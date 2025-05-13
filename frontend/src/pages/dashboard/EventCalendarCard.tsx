import React from "react";
import { useNavigate } from "react-router-dom";
import { Event } from "@/types/event.type";

interface EventCalendarCardProps {
    event: Event;
}

export const EventCalendarCard: React.FC<EventCalendarCardProps> = ({
    event,
}) => {
    const navigate = useNavigate();

    const handleViewEventDetails = () => {
        navigate(`/event/${event._id}/details`);
    };

    return (
        <div
            className="lg:w-[564px] h-20 relative cursor-pointer"
            onClick={handleViewEventDetails}
        >
            <div className="bg-sky-50 rounded-[10px] w-full h-full flex items-center pl-4 pr-4 py-1 relative">
                {/* Color strip */}
                <div className="w-2.5 h-20 left-0 top-0 absolute bg-cyan-500 rounded-[10px]" />

                {/* Time and Event info */}
                <div className="flex flex-col justify-center w-full overflow-hidden gap-2">
                    {/* Row 1: Start time + Title */}
                    <div className="flex items-center px-4 lg:gap-4">
                        <span className="text-zinc-500 text-sm whitespace-nowrap w-16">
                            {event.start_time}
                        </span>
                        <span className="font-bold text-base truncate">
                            {event.title}
                        </span>
                    </div>

                    {/* Row 2: End time + Location */}
                    <div className="flex items-center px-4 lg:gap-4">
                        <span className="text-zinc-500 text-sm whitespace-nowrap w-16">
                            {event.end_time}
                        </span>
                        <span className="text-sm text-gray-600 truncate">
                            Location: {event.location}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
