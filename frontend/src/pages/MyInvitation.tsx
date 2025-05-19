import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import EventInvitationCard from "@/components/invitation/EventInvitationCard";
import { invitationsApi } from "@/constants/api";
import handleAxiosError from "@/errors/axiosErrors";

interface Invitation {
    _id: string;
    title: string;
    description: string;
    createdAt: string;
}

const MyInvitation: React.FC = () => {
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const [loading, setLoading] = useState(true);
    const user = useSelector((state: RootState) => state.auth.user);
    const currentUserId = String(user?._id);
    useEffect(() => {
        if (user) {
            console.log(user._id);
        } else {
            console.log("user not found");
        }
    }, [user]);

    useEffect(() => {
        if (!user || !user._id) return; // <-- prevent call if user is not loaded

        const fetchNotifications = async () => {
            try {
                const res = await invitationsApi.get(`/user/${currentUserId}`, {
                    withCredentials: true,
                });
                console.log("Fetched data:", res.data, Array.isArray(res.data));
                setInvitations(res.data);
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
        return <div className="p-8 text-center text-lg text-sky-700">Loading invitations...</div>;
    }

    return (
        <div className="bg-[#f5fcff] min-h-screen p-4 sm:p-8">
            <h2 className="text-3xl font-bold text-sky-600 text-center mb-8">
                Invitations
            </h2>
            <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
                {Array.isArray(invitations) ? (
                    invitations.map((invitation) => (
                        <EventInvitationCard
                            key={invitation._id}
                            invitationId={invitation._id}
                            currentUserId={currentUserId}
                        />
                    ))
                ) : (
                    <p className="text-red-500">Invalid notification data.</p>
                )}
            </div>
        </div>
    );
};

export default MyInvitation;
