import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Event } from "@/types/eventTypes";
import { useAppSelector } from "@/hooks/useAuth";

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const isPublic = event.type === "Public";
  const { user } = useAppSelector((state) => state.auth);

  const userId = user?._id;
  const isOrganizer = userId === event.organizer_id;

  const handleViewEventDetails = () => {
    navigate(`/event/${event._id}/details`);
  };

  const HoverOverlay = ({ visible }: { visible: boolean }) => (
    <div
      className={`absolute left-0 top-0 w-full h-full bg-black/25 flex flex-col justify-end items-center gap-2 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        onClick={handleViewEventDetails}
        className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-white rounded-[10px] text-neutral-950 text-xs lg:text-base font-sans leading-tight"
      >
        View Details
      </button>
      {isOrganizer && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/event/${event._id}/invite`);
          }}
          className="w-24 h-6 lg:w-60 lg:h-7 px-2.5 py-1 bg-cyan-500 rounded-[10px] text-white text-xs lg:text-base font-sans leading-tight mb-4"
        >
          Invite Users
        </button>
      )}
    </div>
  );

  return (
    <div
      className="w-36 h-48 lg:w-72 lg:h-96 relative"
      onClick={handleViewEventDetails}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card Container */}
      <div className="w-36 h-48 lg:w-72 lg:h-96 min-w-36 p-2 lg:p-4 absolute bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col justify-start items-start gap-2 lg:gap-4">
        {/* Image */}
        <div className="relative w-full">
          <img
            className="w-full h-24 lg:h-60 object-cover rounded-md"
            src={`http://localhost:4000/uploads/events/${event.image_url}`}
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

          {/* Role Tag: Organizer or Attendee */}
          <div className={`absolute top-2 right-2 lg:top-4 lg:right-4 px-2 py-0.5 lg:px-3 lg:py-1.5 rounded-xl inline-flex items-center ${
              isOrganizer ? "bg-red-700" : "bg-cyan-700"
            }`}>
            <span className="text-white text-[10px] lg:text-sm font-semibold leading-snug">
              {isOrganizer ? "Organizer" : "Attendee"}
            </span>
          </div>

          {/* Hover Overlay */}
          <HoverOverlay visible={hovered} />
        </div>

        {/* Title & Description */}
        <div className="flex flex-col justify-start items-start gap-1 lg:gap-2 w-full flex-grow">
          <div className="text-xs lg:text-sm font-bold font-sans leading-snug text-neutral-900 truncate overflow-hidden whitespace-nowrap w-full">
            {event.title}
          </div>
          <div className="text-[10px] lg:text-xs font-normal font-sans leading-tight text-gray-500 line-clamp-2 overflow-hidden">
            {event.description}
          </div>
        </div>

        {/* Status + Date */}
        <div className="flex justify-between items-center w-full mt-auto">
          <div className="h-6 lg:h-7 px-1 lg:px-2.5 lg:py-1 bg-white rounded-[10px] outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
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
