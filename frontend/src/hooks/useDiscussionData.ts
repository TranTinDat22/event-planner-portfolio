import { useEffect, useState } from 'react';
import { discussionApi, messageApi } from '../constants/api';
import { isAxiosError } from 'axios';

interface Discussion {
  _id: string;
  title: string;
  content?: string;
  event_id: string;
  organizer_id: string;
  createdAt: Date;
  is_locked: boolean;
}

interface Message {
  messageId: string;
  discussionId: string;
  parentMessageId?: string;
  authorId: string;
  content: string;
  createdAt: Date;
}

export function useDiscussionData(userId: string) {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string>('');
  const [rootMessages, setRootMessages] = useState<Message[]>([]);
  const [repliesMap, setRepliesMap] = useState<{ [key: string]: Message[] }>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedDiscussion = discussions.find(d => d._id === selectedDiscussionId);

  const fetchDiscussions = async () => {
    setLoading(true);
    try {
      const res = await discussionApi.get(`/organizer/${userId}`, {
        withCredentials: true,
      });
      setDiscussions(res.data);
      setSelectedDiscussionId(res.data[0]?._id ?? '');
    } catch (err) {
      if (isAxiosError(err)) {
        setError(err.response?.data?.message || 'Failed to fetch discussions.');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (discussionId: string) => {
    try {
      const res = await messageApi.get(`/${discussionId}`, {
        withCredentials: true,
      });
      const messages: Message[] = res.data;
      if (!selectedDiscussion) return;

      const roots = messages.filter(m => m.authorId === selectedDiscussion.organizer_id);
      const replies: { [key: string]: Message[] } = {};
      messages.forEach(m => {
        if (m.authorId !== selectedDiscussion.organizer_id && m.parentMessageId) {
          replies[m.parentMessageId] = replies[m.parentMessageId] || [];
          replies[m.parentMessageId].push(m);
        }
      });

      setRootMessages(roots);
      setRepliesMap(replies);
    } catch (err) {
      if (isAxiosError(err)) {
        setError(err.response?.data?.message || 'Failed to fetch messages.');
      }
    }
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
  };
}
