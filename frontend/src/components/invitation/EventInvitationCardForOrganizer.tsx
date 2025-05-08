import React, { useEffect, useState } from "react";
import axios from "axios";

type Invitation = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  event: {
    id: string;
    title: string;
    date: string;
    isPublic: boolean;
    attendeesCount: number;
  };
  receiverId: string;
};

type Props = {
  invitationId: string;
};

const EventInvitationCard: React.FC<Props> = ({ invitationId }) => {
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [sender, setSender] = useState<{ name: string } | null>(null);
  const [reciever, setReciever] = useState<{ name: string } | null>(null);

  const [responded, setResponded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch invitation
  useEffect(() => {
    const fetchInvitation = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/invitation/${invitationId}`
        );
        setInvitation(res.data);
      } catch (err) {
        console.error("Failed to fetch invitation:", err);
        setError("Failed to load invitation");
      }
    };

    fetchInvitation();
  }, [invitationId]);

  // Fetch sender once invitation is available
  useEffect(() => {
    const fetchSender = async () => {
      if (!invitation?.senderId) return;

      try {
        const res = await axios.get(
          `http://localhost:4000/api/users/id/${invitation.senderId}`
        );
        setSender(res.data);
      } catch (err) {
        console.error("Failed to fetch sender info:", err);
      }
    };

    fetchSender();
  }, [invitation?.senderId]);
  useEffect(() => {
    const fetchReciever = async () => {
      if (!invitation?.senderId) return;

      try {
        const res = await axios.get(
          `http://localhost:4000/api/users/id/${invitation.receiverId}`
        );
        setReciever(res.data);
      } catch (err) {
        console.error("Failed to fetch reciever info:", err);
      }
    };

    fetchReciever();
  }, [invitation?.receiverId]);

  const handleRSVP = async (decision: "accept" | "deny") => {
    if (!invitation) return;

    try {
      await axios.patch(
        `http://localhost:4000/api/invitation/${invitation.receiverId}/${invitation.event.id}/${decision}`,
        {},
        { withCredentials: true }
      );
      setResponded(true);
    } catch (error) {
      console.error("RSVP failed:", error);
    }
  };

  // UI early returns must be after all hook calls
  if (error) return <div>{error}</div>;
  if (!invitation) return <div>Loading invitation...</div>;

  const { event } = invitation;

  return (
    <div className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm max-w-3xl w-full relative text-sm">
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            event.isPublic ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {event.isPublic ? "public" : "private"}
        </span>
        <span className="text-gray-400 text-xs">
          {new Date(event.date).toLocaleString()}
        </span>
      </div>

      {/* Sender, Title, Description */}
      <div className="mb-2">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">From:</span>{" "}
          {sender?.name ?? invitation.senderId} to{" "}
          {reciever?.name ?? invitation.receiverId}
        </p>
        <p className="text-base font-bold text-gray-900">{invitation.title}</p>
        <p className="text-gray-700">{invitation.description}</p>
      </div>

      <hr className="my-2" />

      {/* Footer */}
      <div className="flex justify-end items-center">
        {/* <span className="text-gray-600">{event.attendeesCount}+ attendees</span> */}

        <div className="flex items-center justify-between mt-4 w-full">
          <button className="text-blue-500 hover:underline">
            View detail &gt;
          </button>
          {!responded ? (
            <div className="flex gap-2 ">
              <button
                onClick={() => handleRSVP("accept")}
                className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                title="Accept"
              >
                ✓
              </button>
              <button
                onClick={() => handleRSVP("deny")}
                className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                title="Deny"
              >
                ✕
              </button>
            </div>
          ) : (
            <span className="text-green-600 font-medium">RSVP recorded</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventInvitationCard;
