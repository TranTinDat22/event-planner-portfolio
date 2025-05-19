import { EventType } from "@/types/eventTypes";
import React from "react";
import EventCardOverlay from "@/components/event/EventCard/EventCardOverlay";

// Props definition for the ImageBlock component
interface ImageBlockProps {
    event: EventType;
    userId: string | undefined;
    isAttendee: boolean | undefined;
    handleInviteUsers: (e: React.MouseEvent) => void;
    handleRequestToJoin: (e: React.MouseEvent) => void;
    handleViewEventDetails: () => void;
}

// ImageBlock displays the event image, type, role, and overlays action buttons
const ImageBlock: React.FC<ImageBlockProps> = ({
    event,
    userId,
    isAttendee,
    handleInviteUsers,
    handleRequestToJoin,
    handleViewEventDetails,
}) => {
    // Determine if the event is public
    const isPublic = event.type === "Public";
    // Determine if the current user is the organizer
    const isOrganizer = event.organizerId === userId;

    return (
        <div className="relative w-full">
            {/* Event image */}
            <img
                className="w-full h-24 lg:h-60 object-cover rounded-md"
                src={event.imageUrl}
                loading="lazy"
                alt={event.title}
            />

            {/* Event Type Tag (Public/Private) */}
            <div
                className={`absolute top-2 left-2 lg:top-4 lg:left-4 px-2 py-0.5 lg:px-3 lg:py-1.5 rounded-xl inline-flex items-center gap-1 ${
                    isPublic ? "bg-green-500" : "bg-red-500"
                }`}
            >
                <span className="text-white text-[10px] lg:text-sm font-bold leading-snug">
                    {isPublic ? "Public" : "Private"}
                </span>
            </div>

            {/* Role Tag (Organizer/Attendee) */}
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

            {/* Overlay with action buttons (invite, request to join, view details) */}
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
