// useInviteForm.ts
import { useState, useEffect } from "react";
import { eventsApi, groupApi, invitationsApi, userApi } from "@/constants/api";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

/**
 * Custom hook to manage the invite form logic for inviting users to an event.
 * Handles username lookup, validation, and sending invitations.
 */
export const useInviteForm = () => {
    // Get event ID from route params
    const { id: eventId } = useParams();
    // Get current user from Redux store
    const user = useSelector((state: RootState) => state.auth.user);

    // Form state
    const [username, setUsername] = useState("");
    const [userId, setUserId] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [event, setEvent] = useState<any>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    // Fetch event details when eventId changes
    useEffect(() => {
        if (!eventId) return;
        const fetchEvent = async () => {
            try {
                const response = await eventsApi.get(`/${eventId}`, {
                    withCredentials: true,
                });
                setEvent(response.data);
            } catch (err) {
                console.error("Failed to fetch event", err);
            }
        };
        fetchEvent();
    }, [eventId]);

    /**
     * Handles username input changes.
     * Looks up the user by username and updates userId if found.
     */
    const handleUsernameChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const inputUsername = e.target.value;
        setUsername(inputUsername);

        if (!inputUsername) {
            setMessage("");
            setUserId("");
            return;
        }

        setLoading(true);
        try {
            const encodedUsername = encodeURIComponent(inputUsername);
            const response = await userApi.get(`/username/${encodedUsername}`, {
                withCredentials: true,
            });
            setUserId(response.data._id);
            setMessage("");
        } catch (err: any) {
            if (err.response?.status === 404) {
                setMessage("User not found");
            } else {
                setMessage("Error occurred while fetching user.");
            }
            setUserId("");
        } finally {
            setLoading(false);
        }
    };

    /**
     * Handles form submission to send an invitation.
     * Checks if user is already an attendee or already invited.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userId || !eventId) {
            setMessage("Please select a valid user");
            return;
        }

        try {
            // Check if user is already an attendee
            const groupRes = await groupApi.get(`/${eventId}`);
            const isAlreadyAttendee = groupRes.data.userIds.some(
                (u: any) => u._id === userId
            );
            if (isAlreadyAttendee) {
                setMessage("This user is already an attendee of the event.");
                return;
            }

            // Check if user has already been invited
            const existingInvitesRes = await invitationsApi.get(
                `/event/${eventId}`
            );
            const existingInvite = existingInvitesRes.data.find(
                (inv: any) => inv.receiverId._id === userId
            );

            if (existingInvite) {
                if (existingInvite.rsvpStatus !== "pending") {
                    setMessage(
                        "This user has already responded to the invitation."
                    );
                    return;
                } else {
                    setMessage(
                        "Invitation already sent and awaiting response."
                    );
                    return;
                }
            }

            // Send invitation
            await invitationsApi.post(
                "/",
                {
                    event: eventId,
                    receiverId: userId,
                    title: `Invitation from ${user?.name}`,
                    description: `${user?.name} invites you to the ${event?.title}`,
                },
                { withCredentials: true }
            );
            setIsSuccess(true);
            setMessage("User successfully invited to the event.");
        } catch (err: any) {
            setMessage(
                "Failed to add user: " +
                    (err.response?.data?.error || "Unexpected error")
            );
        }
    };

    // Expose state and handlers for use in components
    return {
        username,
        message,
        loading,
        userId,
        isSuccess,
        handleUsernameChange,
        handleSubmit,
    };
};
