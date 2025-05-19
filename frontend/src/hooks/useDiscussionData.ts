import { useEffect, useState } from 'react';
import { discussionApi, messageApi } from '@/constants/api';
import handleAxiosError from '@/errors/axiosErrors';
import { groupApi, userApi } from '@/constants/api';
import { Discussion } from '@/types/discussionTypes';
import { Message } from '@/types/messageTypes';

// Custom hook to manage discussion data for a user
export function useDiscussionData(userId: string) {
  // State for all discussions the user is involved in
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  // State for the currently selected discussion ID
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string>('');
  // State for root messages (organizer messages without parent)
  const [rootMessages, setRootMessages] = useState<Message[]>([]);
  // State for replies, mapped by parent message ID
  const [repliesMap, setRepliesMap] = useState<{ [key: string]: Message[] }>({});
  // State for error messages
  const [error, setError] = useState('');
  // State for loading indicator
  const [loading, setLoading] = useState(false);

  // Find the selected discussion object by ID
  const selectedDiscussion = discussions.find(
    (d) => d._id === selectedDiscussionId
  );

  // Fetch all discussions for the user (as organizer and attendee) using Promise.all
  const fetchAllDiscussions = async () => {
    setLoading(true);
    setError('');

    try {
      // Fetch organizer discussions and attendee event IDs in parallel
      const [organizerRes, attendeeEventIds] = await Promise.all([
        // Organizer's own discussions
        discussionApi.get(`/organizer/${userId}`).catch((err) => {
          console.warn('Failed to fetch organizer discussions:', err.message);
          return { data: [] }; // fallback
        }),

        // Get event IDs for attendee
        getAttendeeEvents().catch((err) => {
          console.warn('Failed to get attendee events:', err.message);
          return [];
        }),
      ]);

      // Fetch discussions for each event the user attends
      const attendeeDiscussionsResults = await Promise.allSettled(
        attendeeEventIds.map((eventId) =>
          discussionApi.get(`/event/${eventId}`)
        )
      );

      // Collect fulfilled attendee discussions
      const attendeeDiscussions = attendeeDiscussionsResults
        .filter(
          (res): res is PromiseFulfilledResult<any> =>
            res.status === 'fulfilled'
        )
        .flatMap((res) => res.value.data);

      // Combine and deduplicate discussions by _id
      const allDiscussionsRaw = [...organizerRes.data, ...attendeeDiscussions];
      const uniqueMap = new Map<string, Discussion>();
      allDiscussionsRaw.forEach((d) => uniqueMap.set(d._id, d));
      const allDiscussions = Array.from(uniqueMap.values());

      setDiscussions(allDiscussions);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message || 'Failed to fetch discussions');
    } finally {
      setLoading(false);
    }
  };

  // Fallback method to fetch discussions if Promise.all fails
  const fetchDiscussions = async () => {
    setLoading(true);
    let organizerDiscussions: Discussion[] = [];
    let attendeeDiscussions: Discussion[] = [];

    try {
      // Try to get organizer's discussions
      const res = await discussionApi.get(`/organizer/${userId}`, {
        withCredentials: true,
      });
      organizerDiscussions = res.data;
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      console.warn('Failed to fetch organizer discussions:', message);
      // Continue to fetch attendee discussions even if organizer fails
    }

    try {
      // Try to get attendee's discussions
      const eventsAttended: any[] = await getAttendeeEvents();
      const eventIds = eventsAttended.map((event) => event._id);

      const attendeeDiscussionsRes = await Promise.allSettled(
        eventIds.map((id) =>
          discussionApi.get(`/event/${id}`, { withCredentials: true })
        )
      );

      attendeeDiscussions = attendeeDiscussionsRes
        .filter(
          (res): res is PromiseFulfilledResult<any> =>
            res.status === 'fulfilled'
        )
        .flatMap((res) => res.value.data);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      console.warn('Failed to fetch attendee discussions:', message);
      // Continue even if attendee fetch fails
    }

    try {
      // Combine and deduplicate discussions
      const allDiscussionsRaw = [
        ...organizerDiscussions,
        ...attendeeDiscussions,
      ];

      const uniqueDiscussionsMap = new Map<string, Discussion>();
      allDiscussionsRaw.forEach((d) => uniqueDiscussionsMap.set(d._id, d));
      const allDiscussions = Array.from(uniqueDiscussionsMap.values());

      setDiscussions(allDiscussions);
    } catch (err: any) {
      setError('Failed to process discussions.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch messages for the selected discussion
  const fetchMessages = async (discussionId: string) => {
    try {
      const res = await messageApi.get(`/${discussionId}`, {
        withCredentials: true,
      });

      const messagesRaw: Message[] = res.data;
      // Attach author names to each message
      const messages: Message[] = await Promise.all(
        messagesRaw.map(async (m) => {
          const name = await getAuthorName(m.authorId);
          return {
            ...m,
            authorName: name,
          };
        })
      );

      if (!selectedDiscussion) return;

      // Filter for root messages (organizer messages without parent)
      const roots = messages.filter(
        (m) =>
          !m.parentMessageId &&
          m.authorId === selectedDiscussion.organizerId._id
      );

      const replies: { [key: string]: Message[] } = {};

      // If no roots exist, create a synthetic root
      let rootIdToUse: string | undefined = roots[0]?.messageId;
      if (!rootIdToUse && messages.length > 0) {
        // Create a synthetic root using a dummy ID
        rootIdToUse = '__synthetic_root__';
        replies[rootIdToUse] = messages.map((m) => ({
          ...m,
          parentMessageId: rootIdToUse,
        }));
      } else {
        // Otherwise, assign replies to real roots
        messages.forEach((m) => {
          if (
            m.parentMessageId ||
            m.authorId !== selectedDiscussion.organizerId._id
          ) {
            const parentId = m.parentMessageId || roots[0]?.messageId;
            if (parentId) {
              replies[parentId] = replies[parentId] || [];
              replies[parentId].push(m);
            }
          }
        });
      }

      // Set root messages, using a synthetic root if needed
      setRootMessages(
        roots.length > 0
          ? roots
          : [
              {
                messageId: rootIdToUse!,
                discussionId: discussionId,
                content: 'This thread has no messages from the organizer.',
                authorId: 'system',
                authorName: 'System',
                createdAt: new Date(),
              },
            ]
      );
      setRepliesMap(replies);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    }
  };

  // Fetch event IDs for the attendee
  const getAttendeeEvents = async (): Promise<string[]> => {
    try {
      const res = await groupApi.get(`/events/${userId}`);
      const eventIds = res.data?.events?.map((e: any) => e._id) || [];
      return eventIds;
    } catch (err: any) {
      console.warn('Failed to get attendee events:', err.message);
      return [];
    }
  };

  // Fetch the author's username by user ID
  const getAuthorName = async (userId: string) => {
    try {
      const res = await userApi.get(`/id/${userId}`);
      return res.data.username;
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    }
  };

  // Create a new message in the current discussion
  const createNewMessage = async (
    content: string,
    parentMessageId?: string
  ) => {
    setLoading(true); // Set loading to true
    try {
      const res = await messageApi.post(
        `/newMessage`,
        {
          discussionId: selectedDiscussionId,
          authorId: userId,
          content: content,
          ...(parentMessageId && { parentMessageId }), // include only if it exists
        },
        { withCredentials: true }
      );

      // After creating a new message, refresh the messages list
      await fetchMessages(selectedDiscussionId);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch discussions when userId changes
  useEffect(() => {
    if (userId) fetchAllDiscussions().catch(() => fetchDiscussions());
  }, [userId]);

  // Fetch messages when selected discussion changes
  useEffect(() => {
    if (selectedDiscussionId && discussions.length > 0) {
      fetchMessages(selectedDiscussionId);
    }
  }, [selectedDiscussionId, discussions]);

  // Return state and actions for use in components
  return {
    discussions,
    selectedDiscussionId,
    setSelectedDiscussionId,
    selectedDiscussion,
    rootMessages,
    repliesMap,
    loading,
    error,
    createNewMessage,
  };
}
