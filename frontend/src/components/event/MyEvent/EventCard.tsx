import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Event } from "../../../types/eventTypes";

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  // Check the Event Type is Public/Private
  const isPublic = event.type === "Public";

  const handleViewEventDetails = () => {
    navigate(`/event/${event._id}/details`);
  };

  const HoverOverlay = ({ visible }: { visible: boolean }) => (
    <div
      className={`absolute left-0 top-0 w-full h-full bg-black/25 flex justify-center items-end transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        onClick={handleViewEventDetails}
        className="w-60 h-7 px-2.5 py-1 bg-white rounded-[10px] inline-flex justify-center items-center gap-[3px] text-neutral-950 text-base font-sans leading-tight mb-4 hover:cursor-pointer"
      >
        View Details
      </button>
    </div>
  );

  return (
    <div
      className="w-72 h-96 relative"
      onClick={handleViewEventDetails}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card Content */}
      <div className="w-72 h-96 min-w-60 p-4 left-0 top-0 absolute bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col justify-start items-start gap-4">
        {/* Image */}
        <div className="relative w-full">
          <img
            className="w-full h-60 object-fill rounded-md"
            src={`http://localhost:4000/uploads/events/${event.image_url}`}
            alt={event.title}
          />

          {/* Event Type Tag - Top Right */}
          <div
            className={`absolute  top-4 left-4 px-3 py-1.5 rounded-xl inline-flex items-center gap-1 ${
              isPublic ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <span className="text-white text-sm font-bold leading-snug">
              {isPublic ? "Public" : "Private"}
            </span>
          </div>

          {/* Hover Overlay */}
          <HoverOverlay visible={hovered} />
        </div>

        {/* Title & Description */}
        <div className="flex flex-col justify-start items-start gap-2 w-full flex-grow">
          <div className="text-sm font-bold font-sans leading-snug text-neutral-900 truncate overflow-hidden whitespace-nowrap w-full">
            {event.title}
          </div>
          <div className="text-xs font-normal font-sans leading-tight text-gray-500 line-clamp-2 overflow-hidden">
            {event.description}
          </div>
        </div>

        {/* Status + Date */}
        <div className="flex justify-between items-center w-full mt-auto">
          <div className="h-7 px-2.5 py-1 bg-white rounded-[10px] outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
            <div className="text-cyan-500 text-base font-normal font-sans leading-tight">
              {event.status}
            </div>
          </div>
          <div className="text-sm font-normal font-sans leading-tight text-gray-700">
            {new Date(event.date).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};
