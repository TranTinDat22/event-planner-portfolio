import React from 'react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  invitation: {
    title: string;
    description: string;
    event: {
      title: string;
      date: string;
      isPublic: boolean;
    };
    sender?: {
      name: string;
    } | null;
    senderId: string;
  };
};

const InvitationModal: React.FC<ModalProps> = ({ isOpen, onClose, invitation }) => {
  if (!isOpen) return null;

  return (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold">{invitation.title}</h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200"
          >
            ✕
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold">Event Details</h4>
            <p>Event: {invitation.event.title}</p>
            <p>Date: {new Date(invitation.event.date).toLocaleString()}</p>
            <p>Status: {invitation.event.isPublic ? 'Public' : 'Private'}</p>
            {/* <p>Attendees: {invitation.event.attendeesCount}</p> */}
          </div>
          
          <div>
            <h4 className="font-semibold">Invitation Details</h4>
            <p>From: {invitation.sender?.name || invitation.senderId}</p>
            <p>Description: {invitation.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvitationModal;