import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
// import EventInvitationCard from "@/components/invitation/EventInvitationCard";
import { invitationsApi } from "@/constants/api";
import handleAxiosError from "@/errors/axiosErrors";
import InvitationCard from "@/components/invitation/InvitationCard";

// Define the Invitation interface to type-check invitation data
interface Invitation {
    _id: string;
    title: string;
    description: string;
    createdAt: string;
}

const MyInvitation: React.FC = () => {
    // State to store fetched invitation data
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    // State to control loading status
    const [loading, setLoading] = useState(true);

    // Get the current logged-in user from Redux store
    const user = useSelector((state: RootState) => state.auth.user);
    const currentUserId = String(user?._id);

    // Debug effect to log the user ID when available
    useEffect(() => {
        if (user) {
            console.log(user._id);
        } else {
            console.log("user not found");
        }
    }, [user]);

    // Fetch invitation data when the user is loaded
    useEffect(() => {
        // Prevent fetching if the user isn't loaded yet
        if (!user || !user._id) return;

        // Async function to fetch invitation data
        const fetchNotifications = async () => {
            try {
                const res = await invitationsApi.get(`/user/${currentUserId}`, {
                    withCredentials: true, // Ensures cookies/session are sent
                });
                console.log("Fetched data:", res.data, Array.isArray(res.data));
                setInvitations(res.data); // Store the fetched data
            } catch (error) {
                // Handle API errors using custom error handler
                const { message } = handleAxiosError(error);
                alert(message);
            } finally {
                // Stop showing the loading message
                setLoading(false);
            }
        };

        fetchNotifications(); // Call the fetch function
    }, [user]);

    // Show loading message while data is being fetched
    if (loading) {
        return (
            <div className="p-8 text-center text-lg text-sky-700">
                Loading invitations...
            </div>
        );
    }

    return (
        <div className="bg-[#f5fcff] min-h-screen p-4 sm:p-8">
            {/* Page title */}
            <h2 className="text-3xl font-bold text-sky-600 text-center mb-8">
                Invitations
            </h2>

            {/* Display list of invitation cards if data is valid */}
            <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
                {Array.isArray(invitations) ? (
                    invitations.map((invitation) => (
                        // <EventInvitationCard
                        //     key={invitation._id}
                        //     invitationId={invitation._id}
                        //     currentUserId={currentUserId}
                        // />
                        <InvitationCard
                            key={invitation._id}
                            invitationId={invitation._id}
                            currentUserId={currentUserId}
                        />
                    ))
                ) : (
                    // Fallback message if data is not in expected array format
                    <p className="text-red-500">Invalid notification data.</p>
                )}
            </div>
        </div>
    );
};

export default MyInvitation;
