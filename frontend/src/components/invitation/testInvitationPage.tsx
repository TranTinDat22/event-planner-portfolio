import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import EventInvitationCard from '@/components/invitation/EventInvitationCard';
import axios from 'axios';
import SideBar from '@/components/common/Sidebar';

interface Invitation {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  receiverId1: string;
}

const InvitationTestPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const user = useSelector((state: RootState) => state.auth.user);
  const receiverId1 = String(user?._id);
  useEffect(() => {
    if (user) {
      console.log(user._id);
    } else {
      console.log('user not found');
    }
  }, [user]);

  useEffect(() => {
    if (!user || !user._id) return; // <-- prevent call if user is not loaded

    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/invitation/userId/${receiverId1}`,
          {
            withCredentials: true,
          }
        );
        console.log('Fetched data:', res.data, Array.isArray(res.data));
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
    return <div className="p-8 text-center">Loading notifications...</div>;
  }

  return (
    <div className="p-8 bg-[#f5fcff] min-h-screen">
      <div className="z-50 fixed top-4 left-4">
        <SideBar />
      </div>
      <h2 className="text-3xl font-bold text-sky-600 mb-6 pl-64">
        Invitations
      </h2>
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {Array.isArray(notifications) ? (
          notifications.map((invitation) => (
            <EventInvitationCard
              key={invitation._id}
              invitationId={invitation._id}
              currentUserId={receiverId1}
            />
          ))
        ) : (
          <p className="text-red-500">Invalid notification data.</p>
        )}
      </div>
    </div>
  );
};

export default InvitationTestPage;
