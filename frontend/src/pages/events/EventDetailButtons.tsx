import React from "react";
import { navigate } from "@/helpers/navigate";
import { useAppSelector } from "@/hooks/useAuth";
import { Event } from "@/types/eventTypes";
import {
    eventsApi,
    userApi,
    requestsApi,
    groupApi,
    notificationApi,
} from "@/constants/api";
import { RoutePath } from "@/constants/route.constants";
import { generatePath } from "react-router-dom";

interface ButtonProps {
    type: string;
    event?: Event;
}

const EventDetailButtons: React.FC<ButtonProps> = ({ type, event }) => {
    const { user } = useAppSelector((state) => state.auth);

    const handleEditEvent = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        if (!event) return;
        navigate(generatePath(RoutePath.EVENT_EDIT, { id: event._id }));
    };

    const handleReturn = () => {
        // Navigate to My Events Page
        navigate(RoutePath.EVENTS);
    };

    const handleInviteUsers = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!event) return;
        navigate(generatePath(RoutePath.EVENT_INVITATIONS, { id: event._id }));
    };

    const handleDiscussion = () => {
        // Navigate to discussion board
        navigate(RoutePath.DISCUSSIONS);
    };

    const handleDeleteEvent = async (event: Event) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );
        if (!confirmDelete) return;

        try {
            console.log("Starting deletion for event:", event);

            // Step 1: Get the group and list of attendees
            const groupResponse = await groupApi.get(`/${event._id}`, {
                withCredentials: true,
            });
            const group = groupResponse.data;
            const attendees = (group.user_ids || []).filter(
                (user: any) => user._id !== event.organizer_id
            );

            console.log(
                "Attendees to notify (excluding organizer):",
                attendees
            );

            // Step 2: Delete the event
            const eventDeleteRes = await eventsApi.delete(`/${event._id}`, {
                withCredentials: true,
            });
            console.log("Event delete response:", eventDeleteRes.status);

            // Step 3: Delete the group associated with the event
            const groupDeleteRes = await groupApi.delete(
                `/event/${event._id}`,
                {
                    withCredentials: true,
                }
            );
            console.log("Group delete response:", groupDeleteRes.status);

            // Step 4: Notify each attendee (excluding organizer) using CANCEL notification
            const notifications = attendees.map((user: any, index: number) => {
                const payload = {
                    title: "Event Cancelled",
                    description: `The event "${
                        event.title || "you were attending"
                    }" has been cancelled.`,
                    receiverId: user._id,
                    event: event._id,
                };

                console.log(
                    `Sending CANCEL notification to user[${index}]:`,
                    payload
                );

                return notificationApi
                    .post(`/cancel`, payload, { withCredentials: true })
                    .then((res) => {
                        console.log(
                            `Notification to ${user._id} success:`,
                            res.status
                        );
                    })
                    .catch((err) => {
                        console.error(
                            `Notification to ${user._id} failed:`,
                            err.response?.data || err.message
                        );
                    });
            });

            await Promise.all(notifications);

            alert("Event and group deleted. Attendees have been notified.");
            navigate(RoutePath.EVENTS);
        } catch (error: any) {
            console.error(
                "Error during event deletion:",
                error.response?.data || error.message
            );
            alert("Failed to delete the event and notify users.");
        }
    };

    const handleRequestToJoin = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!event || !user?._id) return;

        try {
            // Step 1: Send the join request
            const response = await requestsApi.post(
                "/",
                {
                    event_id: event._id,
                    attendee_id: user._id,
                },
                { withCredentials: true }
            );
            alert("Request sent successfully!");
            console.log("Join Request:", response.data);

            // Step 2: Notify the event organizer
            const notificationPayload = {
                title: "New Join Request",
                description: `${user.username} has requested to join your event "${event.title}".`,
                receiverId: event.organizer_id,
                event: event._id,
            };

            const notificationRes = await notificationApi.post(
                "/general",
                notificationPayload,
                { withCredentials: true }
            );

            console.log(
                `Notification sent to organizer (${event.organizer_id}):`,
                notificationRes.status
            );
        } catch (error: any) {
            console.error(
                "Failed to send join request or notification:",
                error
            );

            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                "Failed to send join request.";
            alert(message);
        }
    };

    return (
        <>
            {type === "Edit Event" && (
                <div className="w-[90vw] flex justify-end">
                    <button
                        onClick={handleEditEvent}
                        className="cursor-pointer hover:bg-black/5 hover:px-2 hover:py-1 rounded-[100px] mt-5"
                    >
                        <div className="flex flex-row justify-center items-center gap-2">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="size-6"
                            >
                                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                                <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
                            </svg>

                            <span className="text-black text-lg lg:text-xl font-sans">
                                Edit Event
                            </span>
                        </div>
                    </button>
                </div>
            )}
            {type === "Back Button" && (
                <button
                    onClick={handleReturn}
                    className="lg:ml-10 py-1 hover:bg-black/5 rounded-[100px] hover:cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="#3999BF"
                        className="size-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5 8.25 12l7.5-7.5"
                        />
                    </svg>
                </button>
            )}
            {type === "Invite User" && (
                <button
                    onClick={handleInviteUsers}
                    className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 px-2 py-1 lg:px-4 lg:py-3 "
                >
                    <div className="flex flex-row justify-center items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#FFFFFF"
                            className="size-5 hidden lg:block lg:size-6"
                        >
                            <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                            <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                        </svg>

                        <span className="text-white text-lg lg:text-xl font-sans">
                            Invite User
                        </span>
                    </div>
                </button>
            )}
            {type === "Discussion" && (
                <button
                    onClick={handleDiscussion}
                    className="cursor-pointer lg:h-14 bg-white rounded-xl active:bg-cyan-600 outline-1 outline-cyan-500 px-2 py-1 lg:px-4 lg:py-3 "
                >
                    <div className="flex flex-row justify-center items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#00B4D8"
                            className="size-5 hidden lg:block lg:size-6"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.337 21.718a6.707 6.707 0 0 1-.533-.074.75.75 0 0 1-.44-1.223 3.73 3.73 0 0 0 .814-1.686c.023-.115-.022-.317-.254-.543C3.274 16.587 2.25 14.41 2.25 12c0-5.03 4.428-9 9.75-9s9.75 3.97 9.75 9c0 5.03-4.428 9-9.75 9-.833 0-1.643-.097-2.417-.279a6.721 6.721 0 0 1-4.246.997Z"
                                clipRule="evenodd"
                            />
                        </svg>

                        <span className="text-cyan-500 text-lg lg:text-xl font-sans">
                            Discussion Board
                        </span>
                    </div>
                </button>
            )}
            {type === "Delete" && event && (
                <button
                    onClick={() => handleDeleteEvent(event)}
                    className="cursor-pointer bg-white rounded-xl outline-1 outline-red-500 px-2 py-1 mt-3 lg:mt-0 lg:px-4 lg:py-3 w-full lg:w-auto lg:ml-auto lg:h-14"
                >
                    <div className="text-red-500 text-lg lg:text-xl font-sans">
                        Delete Event
                    </div>
                </button>
            )}
            {type === "Request" && (
                <button
                    onClick={handleRequestToJoin}
                    className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 px-2 py-1 lg:px-4 lg:py-3"
                >
                    <div className="flex flex-row justify-center items-center  gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="#FFFFFF"
                            className="size-5 hidden lg:block lg:size-6"
                        >
                            <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                        </svg>

                        <span className="text-white text-lg lg:text-xl font-sans">
                            Request to Join
                        </span>
                    </div>
                </button>
            )}
        </>
    );
};

export default EventDetailButtons;
