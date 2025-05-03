import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const EventView = () => {
  const { id } = useParams(); // Grab the event ID from URL
  const [event, setEvent] = useState<any>(null);

  console.log(id);

  const fetchEvent = async () => {
    console.log("fetch event reached");
    try {
      const response = await axios.get(
        `http://localhost:5000/api/events/${id}`,
        { withCredentials: true }
      );
      console.log(response);
      setEvent(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (id) {
      fetchEvent();
    }
  }, [id]);

  if (!event) return <div className="text-center mt-8">Loading event...</div>;

  return (
    <div className="max-w-4xl mx-auto my-8 p-8 bg-white shadow-md rounded-2xl">
      <h1 className="text-3xl font-bold text-teal-500 mb-4">{event.title}</h1>
      <p className="text-gray-600 mb-2">
        <strong>Location:</strong> {event.location}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>Date:</strong> {event.date}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>Time:</strong> {event.start_time} - {event.end_time}
      </p>
      <p className="text-gray-700 mt-4">{event.description}</p>
      {event.image_url && (
        <img
          src={`http://localhost:5000/uploads/events/${event.image_url}`}
          alt="Event"
          className="mt-6 rounded-lg"
        />
      )}
    </div>
  );
};

export default EventView;
