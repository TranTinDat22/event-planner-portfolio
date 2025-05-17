import React from 'react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  invitation: {
    title: string;
    description: string;
    event: {
      _id: string;
      title: string;
      date: string;
      type: string;
      imageUrl: string;
    } | null; // <- mark event as possibly null;
    sender?: {
      name: string;
    } | null;
    senderId: string;
    rsvpStatus: string;
  };
};

const InvitationModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  invitation,
}) => {
  console.log(invitation.event?.imageUrl);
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
            {invitation.event ? (
              <>
                <p>Event: {invitation.event.title}</p>
                <p>
                  Date:{' '}
                  {invitation.event.date
                    ? new Date(invitation.event.date).toLocaleString()
                    : 'No date'}
                </p>
                <p>
                  Status:{' '}
                  {invitation.event.type === 'Public' ? 'Public' : 'Private'}
                </p>
                <img
                  src={`http://localhost:4000/api/events/${invitation.event._id}/image`}
                  loading="lazy"
                  alt="Event"
                  className="mt-6 rounded-lg"
                />
              </>
            ) : (
              <p className="text-red-500">
                This event has been deleted or is no longer available.
              </p>
            )}
          </div>

          <div>
            <h4 className="font-semibold">Invitation Details</h4>
            <p>From: {invitation.sender?.name || invitation.senderId}</p>
            <p>Description: {invitation.description}</p>
          </div>
        </div>
        {/* RSVP Status */}
        <div className="mt-6 flex justify-end">
          {invitation.rsvpStatus === 'pending' ? (
            <span className="text-yellow-500 font-semibold text-sm bg-yellow-100 px-3 py-1 rounded-full">
              RSVP Pending
            </span>
          ) : invitation.rsvpStatus === 'accepted' ? (
            <span className="text-green-600 font-semibold text-sm bg-green-100 px-3 py-1 rounded-full">
              RSVP Accepted
            </span>
          ) : (
            <span className="text-red-600 font-semibold text-sm bg-red-100 px-3 py-1 rounded-full">
              RSVP Declined
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvitationModal;
