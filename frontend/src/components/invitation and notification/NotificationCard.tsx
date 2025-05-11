import React, { useEffect, useState } from 'react';
import axios from 'axios';
import InvitationModal from '@/components/invitation and notification/invitationDetailModal'; // adjust path as needed
import { StringColorFormat } from '@faker-js/faker';

type Invitation = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  receiverId: string;
  rsvpStatus?: string;
  event: {
    id: string;
    title: string;
    date: string;
    isPublic: boolean;
    attendeesCount: number;
    type: string;
    image_url: string
  };
};

type Props = {
  data: Invitation;
};

const NotificationCard: React.FC<Props> = ({ data }) => {
  const [sender, setSender] = useState<{ name: string } | null>(null);
  const [receiver, setReceiver] = useState<{ name: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [senderRes, receiverRes] = await Promise.all([
          axios.get(`http://localhost:4000/api/users/id/${data.senderId}`),
          axios.get(`http://localhost:4000/api/users/id/${data.receiverId}`)
        ]);
        setSender(senderRes.data);
        setReceiver(receiverRes.data);
      } catch (err) {
        console.error('Error fetching user info:', err);
      }
    };

    fetchUsers();
  }, [data.senderId, data.receiverId]);

  const handleViewDetail = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md max-w-3xl w-full text-sm mb-4">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-2">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${data.event.isPublic ? 'bg-green-500' : 'bg-red-500'}`}>
          {data.event.isPublic ? 'Public' : 'Private'}
        </span>
        <span className="text-gray-400 text-xs">
          {new Date(data.event.date).toLocaleString()}
        </span>
      </div>

      {/* User Info */}
      <p className="text-sm text-gray-600 mb-1">
        <span className="font-semibold">From:</span> {sender?.name ?? data.senderId} to {receiver?.name ?? data.receiverId}
      </p>

      {/* Title + Description */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">{data.title}</h2>
      <p className="text-gray-800 leading-relaxed">{data.description}</p>

      {/* View event link */}
      <div className="mt-4 text-right">
        <button
          className="text-blue-600 hover:underline text-sm"
          onClick={handleViewDetail}
        >
          View event details &gt;
        </button>
      </div>

      {/* Modal */}
      {data && (
        <InvitationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          invitation={{
            ...data,
            sender: sender,
          }}
        />
      )}
    </div>
  );
};

export default NotificationCard;
