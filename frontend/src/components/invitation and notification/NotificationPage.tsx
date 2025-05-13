import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import NotificationCard from './NotificationCard';
import axios from 'axios';
import { invitationsApi } from '@/constants/api';

type Invitation = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  receiverId: string;
  rsvpStatus: string;
  event: {
    id: string;
    title: string;
    date: string;
    isPublic: boolean;
    attendeesCount: number;
    type: string;
    image_url: string;
  };
};

const NotificationPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!user?._id) return;

    const fetchNotifications = async () => {
      try {
        const res = await invitationsApi.get(`/notification/${user._id}`, {
          withCredentials: true,
        });
        setNotifications(res.data);
      } catch (error) {
        console.error('Failed to fetch notifications', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [user]);

  if (loading) {
    return <div className="p-8 text-center text-gray-600">Loading notifications...</div>;
  }

  return (
    <div className="p-6 bg-[#f5fcff] min-h-screen">
      <h2 className="text-3xl font-bold text-sky-600 text-center mb-8">Notifications</h2>

      <div className="max-w-4xl mx-auto flex flex-col gap-5">
        {Array.isArray(notifications) && notifications.length > 0 ? (
          notifications.map((invitation) => (
            <NotificationCard key={invitation._id} data = {invitation} invitationId= {invitation._id} />
          ))
        ) : (
          <p className="text-center text-gray-500">No notifications available.</p>
        )}
      </div>
    </div>
  );
};

export default NotificationPage;
