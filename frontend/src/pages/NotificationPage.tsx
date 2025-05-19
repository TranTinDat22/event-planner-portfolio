import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import NotificationCard from "@/components/notification/NotificationCard";
import { notificationApi } from "@/constants/api";
import {
    NotificationType,
    NotificationStatus,
} from "@/enums/notification.enums";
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

const NotificationPage: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    const user = useSelector((state: RootState) => state.auth.user);

    useEffect(() => {
        if (!user?._id) return;

        const fetchNotifications = async () => {
            try {
                const res = await notificationApi.get(`/${user._id}`, {
                    withCredentials: true,
                });
                setNotifications(res.data);
            } catch (error) {
                const { message } = handleAxiosError(error);
                alert(message);
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, [user]);

    if (loading) {
        return (
            <div className="p-8 text-center text-gray-600">
                Loading notifications...
            </div>
        );
    }

    return (
        <div className="bg-[#f5fcff] min-h-screen p-4 sm:p-8">
            <h2 className="text-3xl font-bold text-sky-600 text-center mb-8">
                Notifications
            </h2>

            <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
                {Array.isArray(notifications) && notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <NotificationCard
                            key={notification._id}
                            data={notification}
                            notificationId={notification._id}
                        />
                    ))
                ) : (
                    <p className="text-center text-gray-500">
                        No notifications available.
                    </p>
                )}
            </div>
        </div>
    );
};

export default NotificationPage;
