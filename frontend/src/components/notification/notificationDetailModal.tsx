import React from "react";

// Define the props for the NotificationModal component
type ModalProps = {
  isOpen: boolean; // Controls modal visibility
  onClose: () => void; // Function to close the modal
  notification: {
    title: string; // Notification title
    description: string; // Notification description
    sender?: {
      name: string; // Optional sender name
    } | null;
    senderId: string; // Sender ID (fallback if name not present)
    status: "read" | "unread"; // Notification status
  };
};

// NotificationModal displays notification details in a modal dialog
const NotificationModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  notification,
}) => {
  // If modal is not open, render nothing
  if (!isOpen) return null;

  // Determine badge style based on notification status
  const statusBadge = {
    unread: "bg-yellow-100 text-yellow-700",
    read: "bg-green-100 text-green-700",
  }[notification.status];

  return (
    // Modal overlay
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {/* Modal content */}
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header with title, status badge, and close button */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold">{notification.title}</h3>
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${statusBadge} mt-1 inline-block ml-70 `}
          >
            {notification.status === "unread" ? "Unread" : "Read"}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200"
          >
            ✕
          </button>
        </div>

        {/* Notification details */}
        <div className="space-y-4">
          <div>
            <h4 className="font-bold">Notification Details</h4>
            {/* Show sender name if available, otherwise senderId */}
            <p>From: {notification.sender?.name || notification.senderId}</p>
            <p>Description: {notification.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;
