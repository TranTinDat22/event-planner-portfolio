import React, { useEffect, useState } from "react";
import { notificationApi, userApi } from "@/constants/api";

interface Notification {
  _id: string;
  title: string;
  description: string;
  status: string; // e.g. "UNREAD", "READ"
  type: string; // e.g. "update", "general", "reminder"
  senderId: string;
  receiverId: string;
  createdAt?: string;
}

interface User {
  _id: string;
  username: string;
  email: string;
}

export default function NotificationListPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [sender, setSender] = useState<User | null>(null);
  const [receiver, setReceiver] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await notificationApi.get("/");
        const data = res.data;
        setNotifications(data);

        if (data.length > 0) {
          // Fetch only from the first notification for demo (as per request - no map)
          const firstNotification = data[0];
          const senderRes = await userApi.get(`/id/${firstNotification.senderId}`);
          const receiverRes = await userApi.get(`/id/${firstNotification.receiverId}`);
          setSender(senderRes.data);
          setReceiver(receiverRes.data);
        }
      } catch (err) {
        console.error("Failed to fetch notifications", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const getRowColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "unread":
        return "bg-yellow-50";
      case "read":
        return "bg-green-50";
      default:
        return "";
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">All Notifications</h1>

      {loading ? (
        <p className="text-gray-600">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500">No notifications found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-blue-100 text-gray-700 text-left">
              <tr>
                {["Title", "Description", "Type", "Status", "Sender", "Receiver", "Created At"].map((header) => (
                  <th key={header} className="p-4 border-b font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {notifications.map((notif) => (
                <tr
                  key={notif._id}
                  className={`hover:bg-gray-100 ${getRowColor(notif.status)}`}
                >
                  <td className="p-4 border-b">{notif.title}</td>
                  <td className="p-4 border-b">{notif.description}</td>
                  <td className="p-4 border-b">{notif.type}</td>
                  <td className="p-4 border-b">{notif.status}</td>
                  <td className="p-4 border-b">
                    {sender && notif.senderId === sender._id ? sender.username : notif.senderId}
                  </td>
                  <td className="p-4 border-b">
                    {receiver && notif.receiverId === receiver._id ? receiver.username : notif.receiverId}
                  </td>
                  <td className="p-4 border-b">
                    {notif.createdAt ? new Date(notif.createdAt).toLocaleDateString() : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
