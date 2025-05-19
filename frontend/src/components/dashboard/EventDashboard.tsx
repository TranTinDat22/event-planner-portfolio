import React from "react";
import { EventCard } from "@/components/event/EventCard/EventCard";
import pageRibbon from "@/assets/Page_Ribbon.png";
import { EventType } from '@/types/eventTypes';

interface EventDashboardProps {
    events: EventType[];
}

const EventDashboard: React.FC<EventDashboardProps> = ({ events }) => {
    return (
        <>
            <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                Events Dashboard
            </div>

            <div className="relative w-full flex justify-center z-10">
                <img
                    src={pageRibbon}
                    alt="Decorative ribbon"
                    className="absolute z-0 -top-10 w-full pointer-events-none select-none"
                    style={{ height: "100%", objectFit: "cover" }}
                />
                <div className="w-full overflow-x-auto">
                    <div className="grid grid-flow-col auto-cols-max gap-6 px-3 lg:px-10 pb-4">
                        {events.map((event) => (
                            <EventCard
                                key={event._id}
                                event={event}
                                // isAttendee={attendeeStatusMap[event._id] || false}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default EventDashboard;  