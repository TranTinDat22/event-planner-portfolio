import { AttendedEventWithCount } from "@/types/eventTypes";
import { useEffect, useState } from "react";
import { eventsApi, userApi } from "@/constants/api";

interface TopAttendedEventProps {
  mostAttendedEvents: { _id: string; participantCount: number }[];
}

const TopAttendedEvent: React.FC<TopAttendedEventProps> = ({
  mostAttendedEvents,
}) => {
  const [events, setEvents] = useState<AttendedEventWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventsByName = async () => {
      try {
        const responses = await Promise.all(
          mostAttendedEvents.map((item) => eventsApi.get(`/${item._id}`))
        );

        const eventDetails = responses.map((res, index) => ({
          ...res.data,
          participantCount: mostAttendedEvents[index].participantCount,
        }));

        setEvents(eventDetails);
        console.log("Fetched event details with count:", eventDetails);
      } catch (err) {
        console.error("Error fetching events by name:", err);
      } finally {
        setLoading(false);
      }
    };

    if (mostAttendedEvents && mostAttendedEvents.length > 0) {
      fetchEventsByName();
    }
  }, [mostAttendedEvents]);

  console.log(events);
  return (
    <div className="w-[90vw] max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow outline-1 outline-cyan-500">
      <div className="self-stretch min-h-20 bg-white flex items-center justify-center">
        <div className="text-cyan-500 text-3xl font-bold font-['SF_Pro'] leading-loose text-center">
          Top attended events
        </div>
      </div>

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
