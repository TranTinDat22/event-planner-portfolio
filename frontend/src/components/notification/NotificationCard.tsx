import React, { useEffect, useState } from "react";
import { userApi, notificationApi } from "@/constants/api";
import NotificationModal from "@/components/notification/notificationDetailModal";
import {NotificationType, NotificationStatus} from "@/components/notification/notification.enums"
import handleAxiosError from "@/errors/axiosErrors";

type Notification = {
  _id: string;
  title: string;
  description: string;
  senderId: string;
  receiverId: string;
  status: NotificationStatus;
  type: NotificationType;
};

type Props = {
  data: Notification;
  notificationId: string;
};

const NotificationCard: React.FC<Props> = ({ data }) => {
  const [sender, setSender] = useState<{ name: string } | null>(null);
  const [receiver, setReceiver] = useState<{ name: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState<NotificationStatus>(data.status);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [senderRes, receiverRes] = await Promise.all([
          userApi.get(`/id/${data.senderId}`),
          userApi.get(`/id/${data.receiverId}`),
        ]);
        setSender(senderRes.data);
        setReceiver(receiverRes.data);
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    };
    fetchUsers();
  }, [data.senderId, data.receiverId]);

  const markAsRead = async () => {
    try {
      await notificationApi.patch(`/mark-as-read/${data._id}`);
      setStatus(NotificationStatus.READ);
    } catch (error) {
      const { message } = handleAxiosError(error);
        alert(message);
    }
  };

const isRead = status.toLowerCase().trim() === "read";



  const getTypeBadge = (type: NotificationType) => {
    switch (type) {
      case NotificationType.GENERAL:
        return <span className="text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full text-xs font-medium">General</span>;
      case NotificationType.REMINDER:
        return <span className="text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full text-xs font-medium">Reminder</span>;
      case NotificationType.UPDATE:
        return <span className="text-amber-500 bg-orange-100/80 px-2 py-0.5 rounded-full text-xs font-medium">Update</span>;
      case NotificationType.CANCEL:
        return <span className="text-red-600 bg-rose-100 px-2 py-0.5 rounded-full text-xs font-medium">Cancel</span>;
      default:
        return null;
    }
  };
    console.log(data.type.toString())


  return (
    <div className={`border rounded-xl p-5 shadow-md max-w-3xl w-full text-sm mb-4 transition-all ${status === NotificationStatus.UNREAD ? "bg-gray-50 border-gray-300" : "bg-white border-gray-200"}`}>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-1">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">From:</span> {sender?.name ?? data.senderId} to {receiver?.name ?? data.receiverId}
        </p>
        {getTypeBadge(data.type)}
      </div>
      <div className="flex justify-between items-start mb-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
            isRead ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {isRead ? "read" : "not read"}
        </span>
      </div>


      {/* Title + Description */}
      <h2 className="text-lg font-semibold text-gray-900 mb-1">{data.title}</h2>
      <p className="text-gray-800 leading-relaxed">{data.description}</p>

      {/* Action buttons */}
      <div className="flex justify-between mt-4 items-center">
        <button
          className="text-blue-500 hover:underline"
          onClick={() => setIsModalOpen(true)}
        >
          View detail &gt;
        </button>

        {status === NotificationStatus.UNREAD && (
          <button
            onClick={markAsRead}
            className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          >
            Mark as Read
          </button>
        )}
      </div>

      {/* Modal */}
      {data && (
        <NotificationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          notification={{
            ...data,
            sender: sender,
            status: status, // override with local updated status

          }}
        />
      )}
    </div>
  );
};

export default NotificationCard;
