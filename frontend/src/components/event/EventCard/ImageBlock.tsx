import { EventType } from "@/types/eventTypes";
import React from "react";
import EventCardOverlay from "@/components/event/EventCard/EventCardOverlay";

interface ImageBlockProps {
    event: EventType;
    userId: string | undefined;
    isAttendee: boolean | undefined;
    handleInviteUsers: (e: React.MouseEvent) => void;
    handleRequestToJoin: (e: React.MouseEvent) => void;
    handleViewEventDetails: () => void;
}

const ImageBlock: React.FC<ImageBlockProps> = ({
    event,
    userId,
    isAttendee,
    handleInviteUsers,
    handleRequestToJoin,
    handleViewEventDetails,
}) => {
    const isPublic = event.type === "Public";
    const isOrganizer = event.organizerId === userId;

    return (
        <div className="relative w-full">
            <img
                className="w-full h-24 lg:h-60 object-cover rounded-md"
                src={`http://localhost:4000/api/events/${event._id}/image`}
                loading="lazy"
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

            <EventCardOverlay
                isOrganizer={isOrganizer}
                isPublic={isPublic}
                isAttendee={isAttendee}
                handleInviteUsers={handleInviteUsers}
                handleRequestToJoin={handleRequestToJoin}
                handleViewEventDetails={handleViewEventDetails}
            />
        </div>
    );
};
export default ImageBlock;
