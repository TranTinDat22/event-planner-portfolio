import React, { useEffect, useState } from "react";
import axios from "axios";
import NotificationModal from "./notificationDetailModal";
type Invitation = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  event: {
    _id: string;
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
          try {
            const eventRes = await axios.get(
              `http://localhost:4000/api/events/${invitationData.event}`
            );
            eventDetails = eventRes.data;
          } catch (err) {
            console.warn("Event not found — it may have been deleted.");
            eventDetails = null; // Mark the event as missing
          }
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
    setIsModalOpen(true);
    const event = invitation?.event;

    if (!event) {
      return (
        <div className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm max-w-3xl w-full relative text-sm">
          <p className="text-red-500 font-semibold">
            This event has been deleted.
          </p>
          <p className="text-gray-500 text-sm">
            The invitation is no longer valid.
          </p>
        </div>
      );
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md max-w-3xl w-full text-sm mb-4">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-2">
<<<<<<< Updated upstream
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            data.event.isPublic ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {data.event.isPublic ? "Public" : "Private"}
=======
        <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${data.event?.type === 'Public' ? 'bg-green-500' : 'bg-red-500'}`}>
          {data.event?.type === 'Public' ? 'Public' : 'Private'}
>>>>>>> Stashed changes
        </span>
        <span className="text-gray-400 text-xs">
          {data.event?.date ? new Date(data.event?.date).toLocaleString() : "No date"}
        </span>
      </div>

      {/* User Info */}
      <p className="text-sm text-gray-600 mb-1">
        <span className="font-semibold">From:</span>{" "}
        {sender?.name ?? data.senderId}{" "}
        <span className="font-semibold"> To</span>{" "}
        {receiver?.name ?? data.receiverId}
      </p>

      {/* Title + Description */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">{data.title}</h2>
      <p className="text-gray-800 leading-relaxed">{data.description}</p>

      {/* View event link */}
      {invitation?.event === null ? (
        <div className="bg-gray-100 border border-red-300 rounded-xl p-4 text-red-600">
          <p className="font-semibold">This event has been deleted.</p>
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
