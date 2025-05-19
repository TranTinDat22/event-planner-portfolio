import { AttendedEventWithCount } from "@/types/eventTypes";
import { useEffect, useState } from "react";
import { eventsApi, userApi } from "@/constants/api";

// Props interface for the component
interface TopAttendedEventProps {
  mostAttendedEvents: { _id: string; participantCount: number }[];
}

// TopAttendedEvent component displays a table of the most attended events
const TopAttendedEvent: React.FC<TopAttendedEventProps> = ({
  mostAttendedEvents,
}) => {
  // State to hold fetched event details with participant count
  const [events, setEvents] = useState<AttendedEventWithCount[]>([]);
  // State to indicate loading status
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch event details for each event ID in mostAttendedEvents
    const fetchEventsByName = async () => {
      try {
        // Fetch event details in parallel
        const responses = await Promise.all(
          mostAttendedEvents.map((item) => eventsApi.get(`/${item._id}`))
        );

        // Combine fetched event data with participant count
        const eventDetails = responses.map((res, index) => ({
          ...res.data,
          participantCount: mostAttendedEvents[index].participantCount,
        }));

        setEvents(eventDetails);
        // console.log("Fetched event details with count:", eventDetails);
      } catch (err) {
        // Log any errors during fetch
        console.error("Error fetching events by name:", err);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if there are events to fetch
    if (mostAttendedEvents && mostAttendedEvents.length > 0) {
      fetchEventsByName();
    }
  }, [mostAttendedEvents]);

  return (
    <div className="w-[90vw] max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow outline-1 outline-cyan-500">
      {/* Header */}
      <div className="self-stretch min-h-20 bg-white flex items-center justify-center">
        <div className="text-cyan-500 text-3xl font-bold font-['SF_Pro'] leading-loose text-center">
          Top attended events
        </div>
      </div>

      {/* Events Table */}
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-cyan-100 text-zinc-700 text-lg">
            <th className="px-3 py-5">Event Title</th>
            <th className="px-3 py-5">Organizer</th>
            <th className="px-3 py-5">Type</th>
            <th className="px-3 py-5">Date</th>
            <th className="px-3 py-5">Total Attendees</th>
          </tr>
        </thead>
        <tbody className="text-center text-black text-base">
          {/* Render each event as a table row */}
          {events.map((event, index) => (
            <tr key={index} className="border-t">
              <td className="px-3 py-5">{event.title}</td>
              <td className="px-3 py-5">{event.organizerId.username}</td>
              <td className="px-3 py-5">{event.type}</td>
              <td className="px-3 py-5">
                {new Date(event.date).toLocaleDateString()}
              </td>
              <td className="p-3 text-zinc-600">{event.participantCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopAttendedEvent;
