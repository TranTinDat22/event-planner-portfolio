import React, { useEffect, useState } from "react";
import axios from "axios";
import NotificationModal from "./notificationDetailModal";
type Invitation = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  event: {
    title: string;
    date: string;
    type: string;
    image_url: string;
  } | null; // <- mark event as possibly null
  receiverId: string;
  rsvpStatus: string;
};

type Props = {
  data: Invitation;
  invitationId: string;
};

const NotificationCard: React.FC<Props> = ({ data, invitationId }) => {
  const [sender, setSender] = useState<{ name: string } | null>(null);
  const [receiver, setReceiver] = useState<{ name: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [senderRes, receiverRes] = await Promise.all([
          axios.get(`http://localhost:4000/api/users/id/${data.senderId}`),
          axios.get(`http://localhost:4000/api/users/id/${data.receiverId}`),
        ]);
        setSender(senderRes.data);
        setReceiver(receiverRes.data);
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    };
    console.log("Fetched invitation:", data);
    fetchUsers();
  }, [data.senderId, data.receiverId]);

  //fetch the event data
  useEffect(() => {
    const fetchInvitation = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/invitation/${invitationId}`
        );
        const invitationData = res.data;
        let eventDetails = invitationData.event;
        // If it's just a string (the ID), fetch the event details
        if (typeof invitationData.event === "string") {
          const eventRes = await axios.get(
            `http://localhost:4000/api/events/${invitationData.event}`
          );
          eventDetails = eventRes.data;
        }
        setInvitation({ ...invitationData, event: eventDetails });
      } catch (err) {
        console.error("Failed to fetch invitation:", err);
        setError("Failed to load invitation");
      }
    };
    fetchInvitation();
  }, [invitationId]);

  const handleViewDetail = () => {
    {invitation?.event === null ? (
      <div className="bg-gray-100 border border-red-300 rounded-xl p-4 text-red-600">
        <p className="font-semibold">This event has been deleted.</p>
        <p>The notification is kept for your record, but the event no longer exists.</p>
      </div>
    ) : (
      <div className="mt-4 text-right">
        <button
          className="text-blue-600 hover:underline text-sm"
          onClick={handleViewDetail}
        >
          View event details &gt;
        </button>
      </div>
    )}
    
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md max-w-3xl w-full text-sm mb-4">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            data.event?.type === "Public" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {data.event?.type === "Public" ? "Public" : "Private"}
        </span>
        <span className="text-gray-400 text-xs">
          {data.event?.date
            ? new Date(data.event?.date).toLocaleString()
            : "No date"}
        </span>
      </div>

      {/* User Info */}
      <p className="text-sm text-gray-600 mb-1">
        <span className="font-semibold">From:</span>{" "}
        {sender?.name ?? data.senderId} to {receiver?.name ?? data.receiverId}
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
      {invitation && (
        <NotificationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          invitation={{
            ...invitation,
            sender: sender,
          }}
        />
      )}
    </div>
  );
};

export default NotificationCard;
