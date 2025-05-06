import React, { useEffect, useState } from "react";
import { EventCard } from "../../components/event/MyEvent/EventCard";
import WelcomeBanner from "../../components/layout/Banner";
import { Event } from "../../types/eventTypes";
import { eventsApi } from "../../constants/api";
import { useAppSelector } from "../../hooks/useAuth";
import pageRibbon from "../../assets/Page_Ribbon.png";
import HomepageButtons from "./HomepageButtons";

const CARD_WIDTH = 320; // Adjust this based on your card's actual width (including margin/padding)

const Homepage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [visibleEvents, setVisibleEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAppSelector((state) => state.auth);

  const userId = user?._id;

  useEffect(() => {
    if (!userId) return;
    eventsApi
      .get<Event[]>(`/`, { withCredentials: true })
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
    return () => window.removeEventListener("resize", calculateVisibleEvents);
  }, [events]);

  if (loading) return <div>Loading events...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <section className="homepage-container">
      <WelcomeBanner />
      {/* Events Dashboard */}
      <div className="flex flex-col justify-center items-center space-y-10 py-10">
        <div className="text-center text-cyan-500 text-4xl font-bold">
          Events Dashboard
        </div>

        <div className="relative w-full flex justify-center z-10">
          <img
            src={pageRibbon}
            alt="Decorative ribbon"
            className="absolute z-0 -top-10 w-full pointer-events-none select-none"
            style={{ height: "100%", objectFit: "cover" }}
          />
          <div className="flex gap-10 flex-wrap justify-center z-10">
            {visibleEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </div>
        <HomepageButtons label="View All Events"/>
      </div>
    </section>
  );
};

export default Homepage;
