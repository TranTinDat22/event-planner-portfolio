import React, { useEffect, useState } from "react";
import InvitationModal from "@/components/invitation and notification/invitationDetailModal";
import axios from "axios";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";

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
  invitationId: string;
  currentUserId: string;
};

const EventInvitationCard: React.FC<Props> = ({
  invitationId,
  currentUserId,
}) => {
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [sender, setSender] = useState<{ name: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reciever, setReciever] = useState<{ name: string } | null>(null);

  const [message, setMessage] = useState("");
  const user = useSelector((state: RootState) => state.auth.user);
  const senderId = String(user?._id);

  // Fetch invitation
  useEffect(() => {
    const fetchInvitation = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/invitation/${invitationId}`
        );
        console.log("Fetched invitation:", res.data); 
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

  const viewDetail = () => {
    setIsModalOpen(true);
  };

  const handleRSVP = async (decision: "accept" | "deny") => {
    if (!invitation) return;

    try {
      await axios.patch(
        `http://localhost:4000/api/invitation/${invitationId}/${decision}`,
        {},
        { withCredentials: true }
      );
      setInvitation({
        ...invitation,
        rsvpStatus: decision === "accept" ? "accepted" : "declined",
      });
      alert(
        `You have ${
          decision === "accept" ? "accepted" : "declined"
        } the invitation.`
      );
      if (decision === "accept") {
        try {
          const response = await axios.post(
            "http://localhost:4000/api/groups/add-user",
            {
              event_id: invitation.event?._id,
              user_id: user?._id,
            },
            { withCredentials: true }
          );

          setMessage("User successfully added to the event.");
          console.log("Updated Group:", response.data);
        } catch (err: any) {
          setMessage(
            "Failed to add user: " +
              (err.response?.data?.error || "Unknown error")
          );
        }
      }
    } catch (error) {
      console.error("RSVP failed:", error);
      alert("Something went wrong while submitting your RSVP.");
    }
  };

  // UI early returns must be after all hook calls
  if (error) return <div>{error}</div>;

  if (!invitation) return <div>Loading invitation...</div>;
  const isSender = invitation.senderId === currentUserId;

<<<<<<< Updated upstream
  const event = invitation.event;

  if (!event) {
    return (
      <div className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm max-w-3xl w-full relative text-sm">
        <p className="text-red-500 font-semibold">This event has been deleted.</p>
        <p className="text-gray-500 text-sm">The invitation is no longer valid.</p>
      </div>
    );
  }
  
  const isPublic = event?.type?.toLowerCase().trim() === "public";
  
=======
  const isPublic = invitation.event?.type?.toLowerCase().trim() === "public";
>>>>>>> Stashed changes

  return (
    <div className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm max-w-3xl w-full relative text-sm">
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            isPublic ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {isPublic ? "public" : "private"}
        </span>
        <span className="text-gray-400 text-xs">
        {invitation.event?.date ? new Date(invitation.event.date).toLocaleString() : "No date"}
        </span>
      </div>

      {/* Sender, Title, Description */}
      <div className="mb-2">
        <p className="text-sm text-gray-600">
          {isSender ? (
            <>
              <span className="font-bold">From:</span> You{" "}
              <span className="font-bold"> - </span>{" "}
              {reciever?.name ?? invitation.receiverId}
            </>
          ) : (
            <>
              <span className="font-bold">From:</span>{" "}
              {sender?.name ?? invitation.senderId}{" "}
              <span className="font-bold"> - </span> You
            </>
          )}
        </p>
        <p className="text-base font-bold text-gray-900">{invitation.title}</p>
        <p className="text-gray-700">{invitation.description}</p>
      </div>

      <hr className="my-2" />

      {/* Footer */}
      <div className="flex justify-between items-center">
        {/* <span className="text-gray-600">{event.attendeesCount}+ attendees</span> */}

        <div className="flex items-center justify-between mt-4 w-full">
          <button
            className="text-blue-500 hover:underline"
            onClick={viewDetail}
          >
            View detail &gt;
          </button>
          {!isSender && invitation.rsvpStatus === "pending" ? (
            <div className="flex gap-1.5">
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
            !isSender && (
              <span className="text-green-600 font-medium">Responsed</span>
            )
          )}
        </div>
      </div>
      {invitation && (
        <InvitationModal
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

export default EventInvitationCard;
