import React, { useEffect, useState } from "react";
import { EventCard } from "@/components/event/MyEvent/EventCard";
import WelcomeBanner from "@/components/layout/WelcomeBanner";
import { Event } from "@/types/eventTypes";
import { eventsApi } from "@/constants/api";
import { useAppSelector } from "@/hooks/useAuth";
import pageRibbon from "@/assets/Page_Ribbon.png";
import HomepageButtons from "./HomepageButtons";
import DatePicker from "./DatePicker";
import InvitationCard from "./InvitationCard";
import { Invitation } from "@/types/invitationTypes";
import { parseISO, isSameDay } from "date-fns";
import axios from "axios";

const CARD_WIDTH = 320; // Adjust this based on your card's actual width (including margin/padding)

const Homepage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAppSelector((state) => state.auth);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarEvents, setCalendarEvents] = useState<Event[]>([]);

  const [notifications, setNotifications] = useState<Invitation[]>([]);
  const [loadingInvitations, setLoadingInvitations] = useState(true);
  const receiverId1 = String(user?._id);
  const userId = user?._id;

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/invitation/userId/${receiverId1}`,
        {
          withCredentials: true,
        }
      );
      console.log("Fetched data:", res.data, Array.isArray(res.data));
      setNotifications(res.data);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    } finally {
      setLoadingInvitations(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [user]);

  useEffect(() => {
    if (!userId) return;
    eventsApi
      .get<Event[]>(`/organizer/${userId}`, { withCredentials: true })
      .then((res) => setEvents(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [userId]);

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
          <div className="grid grid-cols-4 gap-40 lg:gap-80 overflow-y-auto max-h-screen px-3 lg:px-10">
            {events.map((event) => (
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
        <div className="w-full overflow-x-auto">
          <div className="grid grid-cols-4 gap-52 lg:gap-105 overflow-y-auto max-h-screen px-3 lg:px-10">
            {loadingInvitations ? (
              <div className="p-8 text-center">Loading invitations...</div>
            ) : Array.isArray(notifications) ? (
              notifications.map((invitation) => (
                <InvitationCard
                  key={invitation._id}
                  invitationId={invitation._id}
                  currentUserId={receiverId1}
                  refreshInvitations={fetchNotifications}
                />
              ))
            ) : (
              <p className="text-red-500">Invalid invitation data.</p>
            )}
          </div>
        </div>
        <HomepageButtons label="View All Invitations" />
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
      </div>
    </section>
  );
};

export default Homepage;
