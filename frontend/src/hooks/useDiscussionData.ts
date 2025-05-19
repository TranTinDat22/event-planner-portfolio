import { useEffect, useState } from 'react';
import { discussionApi, messageApi } from '@/constants/api';
import handleAxiosError from '@/errors/axiosErrors';
import { groupApi, userApi } from '@/constants/api';

interface Organizer {
  _id: string;
  username: string;
  name: string;
  email: string;
}
interface Discussion {
  _id: string;
  title: string;
  content?: string;
  eventId: string;
  organizerId: Organizer;
  createdAt: Date;
  is_locked?: boolean;
}
interface Message {
  messageId: string;
  discussionId: string;
  parentMessageId?: string;
  authorId: string;
  content: string;
  createdAt: Date;
  authorName?: string;
}

export function useDiscussionData(userId: string) {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string>('');
  const [rootMessages, setRootMessages] = useState<Message[]>([]);
  const [repliesMap, setRepliesMap] = useState<{ [key: string]: Message[] }>(
    {}
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedDiscussion = discussions.find(
    (d) => d._id === selectedDiscussionId
  );

  // Fetch discussions for both organizer and attendee
  // A faster method to fetch all discussions by using Promise.all
  const fetchAllDiscussions = async () => {
    setLoading(true);
    setError('');

    try {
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

      console.log('Attendee Event IDs:', attendeeEventIds);
      console.log('Organizer Discussions:', organizerRes.data);

      const attendeeDiscussionsResults = await Promise.allSettled(
        attendeeEventIds.map((eventId) =>
          discussionApi.get(`/event/${eventId}`)
        )
      );

      const attendeeDiscussions = attendeeDiscussionsResults
        .filter(
          (res): res is PromiseFulfilledResult<any> =>
            res.status === 'fulfilled'
        )
        .flatMap((res) => res.value.data);

      const allDiscussionsRaw = [...organizerRes.data, ...attendeeDiscussions];

      // Deduplicate using _id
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

  // A fallback method to fetch discussions if Promise.all fails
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
      // Don't setError here — you want to continue fetching attendee discussions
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
      // Again, don't interrupt entire function — just skip attendee part
    }

    try {
      // Combine and deduplicate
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

      // Filter messages to get only those from the selected discussion
      // Organizer messages without parent → root messages
      const roots = messages.filter(
        (m) =>
          !m.parentMessageId &&
          m.authorId === selectedDiscussion.organizerId._id
      );

      const replies: { [key: string]: Message[] } = {};

      // If no roots exist, create a dummy synthetic root
      let rootIdToUse: string | undefined = roots[0]?.messageId;
      if (!rootIdToUse && messages.length > 0) {
        // Create a synthetic root using the first message"s ID
        rootIdToUse = '__synthetic_root__';
        replies[rootIdToUse] = messages.map((m) => ({
          ...m,
          parentMessageId: rootIdToUse,
        }));
      } else {
        // Otherwise assign attendees to real roots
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

  // Fetch events for the attendee
  const getAttendeeEvents = async (): Promise<string[]> => {
    try {
      const res = await groupApi.get(`/events/${userId}`);
      const eventIds = res.data?.events?.map((e: any) => e._id) || [];
      console.log(eventIds);
      return eventIds;
    } catch (err: any) {
      console.warn('Failed to get attendee events:', err.message);
      return [];
    }
  };

  const getAuthorName = async (userId: string) => {
    try {
      const res = await userApi.get(`/id/${userId}`);
      return res.data.username;
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    }
  };

  // Create a new message
  // This function is used to create a new message in the discussion
  const createNewMessage = async (
    content: string,
    parentMessageId?: string
  ) => {
    setLoading(true); // Set loading to true
    console.log(content);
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

      const newMessage: Message = res.data;
      console.log(newMessage);

      await fetchMessages(selectedDiscussionId);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    } finally {
      setLoading(false);
    }
    console.log(content);
  };

  useEffect(() => {
    if (userId) fetchAllDiscussions().catch(() => fetchDiscussions());
  }, [userId]);

  useEffect(() => {
    if (selectedDiscussionId && discussions.length > 0) {
      fetchMessages(selectedDiscussionId);
    }
  }, [selectedDiscussionId, discussions]);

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
