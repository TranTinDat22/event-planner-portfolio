import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  notification: {
    title: string;
    description: string;
    sender?: {
      name: string;
    } | null;
    senderId: string;
    status: "read" | "unread";

  };
};

const NotificationModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  notification,
}) => {
  if (!isOpen) return null;
    const statusBadge = {
    unread: "bg-yellow-100 text-yellow-700",
    read: "bg-green-100 text-green-700",
  }[notification.status];


  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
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

        <div className="space-y-4">
          <div>
            <h4 className="font-bold">Notification Details</h4>
            <p>From: {notification.sender?.name || notification.senderId}</p>
            <p>Description: {notification.description}</p>
          </div>
          </div>
      </div>
    </div>
  );
};

export default NotificationModal;
