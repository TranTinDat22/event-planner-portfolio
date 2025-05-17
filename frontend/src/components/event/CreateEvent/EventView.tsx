import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { eventsApi } from "@/constants/api";

const EventView = () => {
    const { id } = useParams(); // Grab the event ID from URL
    const [event, setEvent] = useState<any>(null);

    console.log(id);

    // Fetch event details from API
    const fetchEvent = async () => {
        console.log("fetch event reached");
        try {
            const response = await eventsApi.get(`/${id}`, {
                withCredentials: true,
            });
            console.log(response);
            setEvent(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    // Fetch event when component mounts or id changes
    useEffect(() => {
        if (id) {
            fetchEvent();
        }
    }, [id]);

    if (!event) return <div className="text-center mt-8">Loading event...</div>;

    return (
        <div className="max-w-4xl mx-auto my-8 p-8 bg-white shadow-md rounded-2xl">
            <h1 className="text-3xl font-bold text-blue-500 mb-4">
                {event.title}
            </h1>
            <p className="text-gray-600 mb-2">
                <strong>Location:</strong> {event.location}
            </p>
            <p className="text-gray-600 mb-2">
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="text-gray-600 mb-2">
                <strong>Time:</strong> {event.startTime} - {event.endTime}
            </p>
            <p className="text-gray-700 mt-4">{event.description}</p>
            {event.imageUrl && (
                <img
                    src={`http://localhost:4000/api/events/${event._id}/image`}
                    loading="lazy"
                    alt={event.title}
                    className="mt-6 rounded-lg"
                />
            )}
        </div>
    );
};

export default EventView;
