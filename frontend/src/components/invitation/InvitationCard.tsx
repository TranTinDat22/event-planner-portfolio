import React, { useState } from "react";
import InvitationModal from "@/components/invitation/invitationDetailModal";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import useInvitationData from "@/hooks/useInvitationData";
import InvitationCardContent from "@/components/invitation/InvitationCardContent";

interface Props {
  invitationId: string;
  currentUserId: string;
}

const EventInvitationCard: React.FC<Props> = ({ invitationId, currentUserId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const {
    invitation,
    sender,
    receiver,
    error,
    setInvitation,
  } = useInvitationData(invitationId);

  if (error) return <div>{error}</div>;
  if (!invitation) return <div>Loading invitation...</div>;

  const isSender = invitation.senderId === currentUserId;

  return (
    <div className="bg-white border border-gray-300 rounded-xl p-4 shadow-sm max-w-3xl w-full relative text-sm">
      <InvitationCardContent
        invitation={invitation}
        sender={sender}
        receiver={receiver}
        isSender={isSender}
        currentUser={user}
        setInvitation={setInvitation}
        openModal={() => setIsModalOpen(true)}
      />

      <InvitationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        invitation={{ ...invitation, sender }}
      />
    </div>
  );
};

export default EventInvitationCard;
