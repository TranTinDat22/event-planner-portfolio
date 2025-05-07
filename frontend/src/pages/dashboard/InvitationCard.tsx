import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Invitation } from "../../types/invitationTypes";

interface InvitationCardProps {
  invitation: Invitation;
}

const InvitationCard: React.FC = () => {
  const navigate = useNavigate();

  const handleViewInvitationDetails = () => {
    // navigate(`/event/${event._id}/details`);
    navigate(`/`);
  };

  return (
    <div className="w-36 h-48 lg:w-72 lg:h-96 relative">
      {/* Card Container */}
      <div className="w-36 h-48 lg:w-72 lg:h-96 min-w-36 p-2 lg:p-4 absolute bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col justify-start items-start gap-2 lg:gap-4"></div>
    </div>
  );
};

export default InvitationCard;