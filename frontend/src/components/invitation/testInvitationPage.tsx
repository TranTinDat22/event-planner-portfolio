import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store'; // Adjust path as needed
import InvitationCard from './EventInvitationCard'; // Adjust path as needed
import axios from 'axios';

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
    if (!user || !user._id) return; // <-- prevent call if user is not loaded

    const fetchNotifications = async () => {
      try {
        const res = await axios.get(`/api/invitation/reciever/${receiverId1}`, {
          withCredentials: true
        }); 
        console.log('Fetched data:', res.data, Array.isArray(res.data)); // <-- add this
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
      <h2 className="text-3xl font-bold text-sky-600 mb-6">Invitations</h2>
      <div className="max-w-4xl mx-auto">
      {Array.isArray(notifications) ? (
  notifications.map((invitation) => (
    <InvitationCard key={invitation._id} invitationId={invitation._id} />
  ))
) : (
  <p className="text-red-500">Invalid notification data.</p>
)}

      </div>
    </div>
  );
};

export default InvitationTestPage;
