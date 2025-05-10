import React, { useEffect, useState } from "react";
import { EventCard } from "@/components/event/MyEvent/EventCard";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import { Event } from "@/types/event.type";
import { eventsApi } from "@/constants/api";
import { useAppSelector } from "@/hooks/useAuth";
import pageRibbon from "@/assets/Page_Ribbon.png";
import HomepageButtons from "@/pages/dashboard/HomepageButtons";
import DatePicker from "@/pages/dashboard/DatePicker";
import { parseISO, isSameDay } from "date-fns";

const CARD_WIDTH = 320; // Adjust this based on your card's actual width (including margin/padding)

const Homepage: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [visibleEvents, setVisibleEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAppSelector((state) => state.auth);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [calendarEvents, setCalendarEvents] = useState<Event[]>([]);

    const userId = user?._id;

    useEffect(() => {
        if (!userId) return;
        eventsApi
            .get<Event[]>(`/organizer/${userId}`, { withCredentials: true })
            .then((res) => setEvents(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [userId]);

    const calculateVisibleEvents = () => {
        const screenWidth = window.innerWidth;
        const cardsPerRow = Math.floor(screenWidth / CARD_WIDTH);
        setVisibleEvents(events.slice(0, cardsPerRow));
    };

    useEffect(() => {
        if (events.length === 0) return;
        calculateVisibleEvents();
        window.addEventListener("resize", calculateVisibleEvents);
        return () =>
            window.removeEventListener("resize", calculateVisibleEvents);
    }, [events]);

    // Filter on client side when date or events change
    useEffect(() => {
        if (!events.length) return;

        const filtered = events.filter((event) => {
            if (!event.date) return false;
            return isSameDay(parseISO(event.date), selectedDate);
        });

        setCalendarEvents(filtered);
    }, [selectedDate, events]);

    if (loading) return <div>Loading events...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <section className="homepage-container">
            <WelcomeBanner />
            {/* Events Dashboard */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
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
                    <div className="flex gap-5 lg:gap-10 flex-wrap justify-center z-10">
                        {visibleEvents.map((event) => (
                            <EventCard key={event._id} event={event} />
                        ))}
                    </div>
                </div>
                <HomepageButtons label="View All Events" />
            </div>

            {/* Invitations Dashboard */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10 bg-cyan-100/20">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    My Invitations
                </div>
            </div>

            {/* Events Calendar */}
            <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
                <div className="text-center text-cyan-500 text-xl lg:text-4xl font-bold">
                    Events Calendar
                </div>
                <DatePicker
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    calendarEvents={calendarEvents}
                />
                {/* <div className="mt-4 flex gap-5 lg:gap-10 flex-wrap justify-center z-10">
          {calendarEvents.length > 0 ? (
            calendarEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))
          ) : (
            <p className="text-gray-500 mt-2">No events found on this day.</p>
          )}
        </div> */}
            </div>
        </section>
    );
};

export default Homepage;
