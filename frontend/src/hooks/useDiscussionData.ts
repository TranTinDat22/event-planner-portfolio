import { useEffect, useState, useRef } from 'react';
import { discussionApi, messageApi } from '../constants/api';
import axios, { isAxiosError } from 'axios';
import handleAxiosError from '../errors/axiosErrors';
import { groupApi, userApi } from '../constants/api';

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
  event_id: string;
  organizer_id: Organizer;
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

  const fetchDiscussions = async () => {
    setLoading(true);
    // Get the discussions associated with the user
    // 1. Get organizer's discussions
    try {
      const organizerDiscussionsRes = await discussionApi.get(
        `/organizer/${userId}`,
        {
          withCredentials: true,
        }
      );

      // 2. Get attendee's discussions
      const eventsAttended: any[] = await getAttendeeEvents();
      const eventIds = eventsAttended.map((event) => event._id); // Pass the event objects ID returned into a new array

      const attendeeDiscussionsRes = await Promise.allSettled(
        eventIds.map((id) =>
          discussionApi.get(`/event/${id}`, { withCredentials: true })
        )
      );

      // 3. Combine and deduplicate
      const attendeeDiscussions: Discussion[] = attendeeDiscussionsRes
        .filter(
          (res): res is PromiseFulfilledResult<any> =>
            res.status === 'fulfilled'
        )
        .flatMap((res) => res.value.data);

      // Combine and deduplicate by _id
      const allDiscussionsRaw = [
        ...organizerDiscussionsRes.data,
        ...attendeeDiscussions,
      ];

      // Remove duplicates
      const uniqueDiscussionsMap = new Map<string, Discussion>();
      // for (const d of allDiscussionsRaw) {
      //   uniqueDiscussionsMap.set(d._id, d);
      // }
      allDiscussionsRaw
        .filter((item, index) => allDiscussionsRaw.indexOf(item) == index)
        .forEach((d) => uniqueDiscussionsMap.set(d._id, d));
      const allDiscussions = Array.from(uniqueDiscussionsMap.values());

      setDiscussions(allDiscussions);

      // if (allDiscussions.length > 0) {
      //   setSelectedDiscussionId(allDiscussions[0]._id);
      // }
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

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

      // Organizer messages without parent → root messages
      const roots = messages.filter(
        (m) =>
          !m.parentMessageId &&
          m.authorId === selectedDiscussion.organizer_id._id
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
            m.authorId !== selectedDiscussion.organizer_id._id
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

  const getAttendeeEvents = async (): Promise<string[]> => {
    try {
      const res = await groupApi.get(`/users/${userId}/events-from-groups`);

      const eventsGroup = res.data.events;
      console.log(eventsGroup);

      return eventsGroup;
    } catch (err: any) {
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
    if (userId) fetchDiscussions();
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
