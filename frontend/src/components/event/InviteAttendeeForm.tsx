import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import axios from "axios";
import Banner from "@/components/layout/Banner";
import { eventsApi, groupApi, invitationsApi, userApi } from "@/constants/api";

// InviteAttendeeForm allows an organizer to invite a user to an event by username
const InviteAttendeeForm = () => {
    // Get event ID from route params
    const { id: eventId } = useParams();
    // State for username input
    const [username, setUsername] = useState("");
    // State for resolved user ID after username lookup
    const [userId, setUserId] = useState("");
    // State for feedback messages (errors, success, etc.)
    const [message, setMessage] = useState("");
    // Loading state for async operations
    const [loading, setLoading] = useState(false);
    // Get current logged-in user from Redux store
    const user = useSelector((state: RootState) => state.auth.user);
    // State for event details
    const [event, setEvent] = useState<any>(null);
    // State to track if invitation was successful
    const [isSuccess, setIsSuccess] = useState(false);

    // Fetch event details on mount or when eventId changes
    useEffect(() => {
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

        if (eventId) {
            fetchEvent();
        }
    }, [eventId]);

    // Handle username input change and lookup user by username
    const handleUsernameChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const inputUsername = e.target.value;
        setUsername(inputUsername);

        if (inputUsername) {
            setLoading(true);
            try {
                const encodedUsername = encodeURIComponent(inputUsername);
                // Fetch user by username
                const response = await userApi.get(
                    `/username/${encodedUsername}`,
                    { withCredentials: true }
                );

                setUserId(response.data._id);
                setMessage("");
            } catch (err: any) {
                // Handle user not found or other errors
                if (err.response?.status === 404) {
                    setMessage("User not found");
                } else {
                    setMessage("Error occurred while fetching user.");
                }
                setUserId("");
            } finally {
                setLoading(false);
            }
        } else {
            setMessage("");
            setUserId("");
        }
    };

    // Handle form submission to send invitation
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!userId) {
            setMessage("Please select a valid user");
            return;
        }

        try {
            // 1. Check if the user is already an attendee of the event
            const groupRes = await groupApi.get(`/${eventId}`);

            const isAlreadyAttendee = groupRes.data.userIds.some(
                (u: any) => u._id === userId
            );

            if (isAlreadyAttendee) {
                setMessage("This user is already an attendee of the event.");
                return;
            }

            // 2. Check if an invitation already exists for this user and event
            const existingInvitesRes = await invitationsApi.get(
                `/event/${eventId}`
            );

            const existingInvite = existingInvitesRes.data.find(
                (invitation: any) => invitation.receiverId._id === userId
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
            // 3. Send new invitation to the user
            const response = await invitationsApi.post(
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
            console.log("Updated Group:", response.data);
        } catch (err: any) {
            setMessage(
                "Failed to add user: " +
                    (err.response?.data?.error ||
                        `${err.response?.data?.error}`)
            );
        }
    };

    return (
        <div className="flex flex-col items-center bg-gray-50 min-h-screen">
            {/* Banner - Navbar */}
            <Banner title="Invitations" />

            {/* Form container */}
            <div className="max-w-3xl mx-auto mt-12 bg-white shadow-lg rounded-2xl p-10 border border-gray-200">
                <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
                    Invite a User to Event
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block mb-2 font-semibold text-gray-700">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={handleUsernameChange}
                            placeholder="Enter username"
                            className="w-full px-6 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    {/* Show loading indicator while searching for user */}
                    {loading && (
                        <p className="text-sm text-blue-500 animate-pulse">
                            Searching...
                        </p>
                    )}
                    {/* Show success or error message */}
                    {message && isSuccess ? (
                        <p className="text-sm text-center text-green-600 font-medium">
                            {message}
                        </p>
                    ) : (
                        message && (
                            <p className="text-sm text-center text-red-600 font-medium">
                                {message}
                            </p>
                        )
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                        disabled={loading || !userId}
                    >
                        Send Invitation
                    </button>
                </form>
            </div>
        </div>
    );
};

export default InviteAttendeeForm;
