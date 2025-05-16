import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { EventType } from "@/types/eventTypes";
import { useAppSelector } from "@/hooks/useAuth";
import { requestsApi, groupApi, notificationApi } from "@/constants/api";
import { generatePath } from "react-router-dom";
import { RoutePath } from "@/constants/route.constants";

interface EventCardProps {
    event: EventType;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const [isAttendee, setIsAttendee] = useState<boolean>(false);

    const isPublic = event.type === "Public";
    const userId = user?._id;
    const isOrganizer = event.organizerId === userId;

    useEffect(() => {
        if (!event._id) return;

        const checkIfUserIsAttendee = async () => {
            try {
                const groupRes = await groupApi.get(`/${event._id}`);

                if (!groupRes.data || !Array.isArray(groupRes.data.user_ids)) {
                    console.warn(
                        "Group data is missing or malformed:",
                        groupRes.data
                    );
                    setIsAttendee(false); // Or handle differently depending on your logic
                    return;
                }

                const userIds = groupRes.data.user_ids;
                const isAttendee = userIds.some(
                    (u: any) => u._id === user?._id
                );
                setIsAttendee(isAttendee);
            } catch (err) {
                console.error("Error checking attendee status:", err);
                setIsAttendee(false); // Optional fallback
            }
        };
        checkIfUserIsAttendee();
    }, [event._id, user?._id]);

    const handleViewEventDetails = () => {
        navigate(generatePath(RoutePath.EVENT_DETAILS, { id: event._id }));
    };

    const handleInviteUsers = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate(generatePath(RoutePath.EVENT_INVITATIONS, { id: event._id }));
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

    try {
      // Step 1: Send the join request
      const response = await requestsApi.post(
        "/",
        {
          eventId: event._id,
          attendeeId: user._id,
        },
        { withCredentials: true }
      );
      alert("Request sent successfully!");
      console.log("Join Request:", response.data);
            // Step 2: Notify the event organizer
            const notificationPayload = {
                title: "New Join Request",
                description: `${user.username} has requested to join your event "${event.title}".`,
                receiverId: event.organizerId,
                event: event._id,
            };

            const notificationRes = await notificationApi.post(
                "/general",
                notificationPayload,
                { withCredentials: true }
            );

            console.log(
                `Notification sent to organizer (${event.organizerId}):`,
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
        <div
            className="w-36 h-48 lg:w-72 lg:h-96 relative group cursor-pointer"
            onClick={handleViewEventDetails}
        >
            {/* Card Background Container */}
            <div className="absolute inset-0 p-2 lg:p-4 bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col z-0">
                {/* Image Block */}
                <div className="relative w-full">
                    <img
                        className="w-full h-24 lg:h-60 object-cover rounded-md"
                        src={`http://localhost:4000/uploads/events/${event.imageUrl}`}
                        alt={event.title}
                    />

                    {/* Event Type Tag */}
                    <div
                        className={`absolute top-2 left-2 lg:top-4 lg:left-4 px-2 py-0.5 lg:px-3 lg:py-1.5 rounded-xl inline-flex items-center gap-1 ${
                            isPublic ? "bg-green-500" : "bg-red-500"
                        }`}
                    >
                        <span className="text-white text-[10px] lg:text-sm font-bold leading-snug">
                            {isPublic ? "Public" : "Private"}
                        </span>
                    </div>

                    {/* Role Tag */}
                    <div
                        className={`absolute top-2 right-2 lg:top-4 lg:right-4 px-2 py-0.5 lg:px-3 lg:py-1.5 rounded-xl inline-flex items-center ${
                            isOrganizer ? "bg-white" : "bg-cyan-700"
                        }`}
                    >
                        <span
                            className={`text-[10px] lg:text-sm font-semibold leading-snug ${
                                isOrganizer ? "text-cyan-700" : "text-white"
                            }`}
                        >
                            {isOrganizer ? "Organizer" : "Attendee"}
                        </span>
                    </div>

                    {/* Hover Overlay with Buttons */}
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto flex flex-col justify-end items-center gap-2 transition-opacity duration-300 z-10">
                        {isOrganizer && (
                            <button
                                onClick={handleInviteUsers}
                                className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-cyan-500 rounded-[10px]  leading-tight "
                            >
                                <div className="flex flex-row justify-center items-center px-2.5  gap-2">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="#FFFFFF"
                                        className="size-6"
                                    >
                                        <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                                        <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                                    </svg>

                                    <span className="text-white text-xs lg:text-base font-sans">
                                        Invite User
                                    </span>
                                </div>
                            </button>
                        )}
                        {/* Request to Join Event button */}
                        {!isOrganizer && isPublic && !isAttendee && (
                            <button
                                onClick={handleRequestToJoin}
                                className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-cyan-500 rounded-[10px]  leading-tight "
                            >
                                <div className="flex flex-row justify-center items-center px-2.5  gap-2">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="#FFFFFF"
                                        className="size-6"
                                    >
                                        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                                    </svg>

                                    <span className="text-white text-xs lg:text-base font-sans">
                                        Request to Join
                                    </span>
                                </div>
                            </button>
                        )}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleViewEventDetails();
                            }}
                            className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-white rounded-[10px] text-neutral-950 text-xs lg:text-base font-sans leading-tight mb-2"
                        >
                            View Details
                        </button>
                    </div>
                </div>

                {/* Title and Description */}
                <div className="flex flex-col justify-start items-start gap-1 lg:gap-2 w-full flex-grow mt-1">
                    <div className="text-xs lg:text-sm font-bold font-sans leading-snug text-neutral-900 truncate w-full">
                        {event.title}
                    </div>
                    <div className="text-[10px] lg:text-xs font-normal font-sans leading-tight text-gray-500 line-clamp-2">
                        {event.description}
                    </div>
                </div>

                {/* Status and Date */}
                <div className="flex justify-between items-center w-full mt-auto">
                    <div className="h-6 lg:h-7 px-1 lg:px-2.5 bg-white rounded-[10px] outline outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
                        <div className="text-cyan-500 text-[10px] lg:text-base font-normal font-sans leading-tight">
                            {event.status}
                        </div>
                    </div>
                    <div className="text-[10px] lg:text-sm font-normal font-sans leading-tight text-gray-700">
                        {new Date(event.date).toLocaleDateString()}
                    </div>
                </div>
            </div>
        </div>
    );
};
