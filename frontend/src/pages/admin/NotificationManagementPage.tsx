import { useEffect, useState } from "react";
import { notificationApi, userApi } from "@/constants/api";
import {Notification} from "@/types/notificationTypes"; 

/**
 * NotificationListPage component displays a list of all notifications for the admin panel.
 *
 * - Fetches notifications from the backend API on mount.
 * - Retrieves sender and receiver usernames for each notification.
 * - Displays notifications in a table with columns for title, description, type, status, sender, receiver, and creation date.
 * - Highlights rows based on notification status (e.g., unread, read).
 * - Shows loading and empty states as appropriate.
 *
 * @component
 * @returns {JSX.Element} The rendered notification management page.
 */
export default function NotificationListPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [usernames, setUsernames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await notificationApi.get("/");
        const data: Notification[] = res.data;
        setNotifications(data);

        const userCache: Record<string, string> = {};
        for (const notif of data) {
          if (!userCache[notif.senderId]) {
            try {
              const senderRes = await userApi.get(`/id/${notif.senderId}`);
              userCache[notif.senderId] = senderRes.data.username;
            } catch {
              userCache[notif.senderId] = notif.senderId;
            }
          }
          if (!userCache[notif.receiverId]) {
            try {
              const receiverRes = await userApi.get(`/id/${notif.receiverId}`);
              userCache[notif.receiverId] = receiverRes.data.username;
            } catch {
              userCache[notif.receiverId] = notif.receiverId;
            }
          }
        }

        setUsernames(userCache);
      } catch (err) {
        console.error("Failed to fetch notifications", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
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
                <tr key={notif._id} className={`hover:bg-gray-100 ${getRowColor(notif.status)}`}>
                  <td className="p-4 border-b">{notif.title}</td>
                  <td className="p-4 border-b">{notif.description}</td>
                  <td className="p-4 border-b">{notif.type}</td>
                  <td className="p-4 border-b">{notif.status}</td>
                  <td className="p-4 border-b">{usernames[notif.senderId] || notif.senderId}</td>
                  <td className="p-4 border-b">{usernames[notif.receiverId] || notif.receiverId}</td>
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
