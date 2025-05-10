import "@/pages/events/event.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppSelector } from "@/hooks/useAuth";
import Banner from "@/components/layout/Banner";
import axios from "axios";

const EventDetails = () => {
    const navigate = useNavigate();

    const { id } = useParams(); // Grab the event ID from URL
    const { user } = useAppSelector((state) => state.auth);

    const [event, setEvent] = useState<any>(null);
    const [organizer, setOrganizer] = useState<any>(null);

    console.log(id);

    const fetchEvent = async () => {
        console.log("fetch event reached");
        try {
            const response = await axios.get(
                `http://localhost:4000/api/events/${id}`,
                { withCredentials: true }
            );
            console.log(response);
            setEvent(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchOrganizer = async () => {
        console.log("fetch organizer reached");
        try {
            const response = await axios.get(
                `http://localhost:4000/api/users/id/${event.organizer_id}`,
                { withCredentials: true }
            );
            console.log(response);
            setOrganizer(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (id) {
            fetchEvent();
        }
    }, [id]);

    useEffect(() => {
        if (event && event.organizer_id) {
            fetchOrganizer();
        }
    }, [event]); // Only run when 'event' has been fetched

    if (!event) return <div className="text-center mt-8">Loading event...</div>;
    if (!organizer)
        return <div className="text-center mt-8">Loading organizer...</div>;

    console.log(event.organizer_id);

    // Check the Event Type is Public/Private
    const isPublic = event.type === "Public";
    // Check the current user is organizer or not
    const isOrganizer = user?._id === organizer._id;

    const handleReturn = () => {
        // Navigate to My Events Page
        navigate("/MyEvent");
    };

    return (
        <section className="event-details-container">
            <Banner title="View Event Details" />
            <div className="event-detail-header">
                {/* Back Button */}
                <button
                    onClick={handleReturn}
                    className="lg:ml-10 py-1 hover:bg-black/5 rounded-[100px] hover:cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="#3999BF"
                        className="size-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5 8.25 12l7.5-7.5"
                        />
                    </svg>
                </button>

                <div className="flex flex-col items-center space-y-1">
                    {/* Title and Tag Grouped */}
                    <div className="event-title-container">
                        <div className="event-title">{event.title}</div>
                        <span className="event-status-tag">{event.status}</span>
                    </div>

                    {/* User Role */}
                    <div className="user-role text-center">
                        {isOrganizer ? "(Organizer)" : "Attendee"}
                    </div>

                    {/* Date & Time */}
                    <div className="w-full flex justify-center">
                        <div className="event-date-time px-6 inline-flex items-center gap-6">
                            {/* Calendar Icon Circle */}
                            <div className="flex items-center justify-center w-8 h-8 rounded-[100px] bg-cyan-500/30 outline-[10px] outline-cyan-500/30">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="#FFFFFF"
                                    className="size-6"
                                >
                                    <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                                    <path
                                        fillRule="evenodd"
                                        d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>

                            {/* Date and Time Text */}
                            <div className="flex flex-col text-zinc-500 text-xl leading-relaxed">
                                <div>
                                    <span className="font-bold">Date:</span>
                                    <span className="ml-1 font-normal">
                                        {new Date(
                                            event.date
                                        ).toLocaleDateString()}
                                    </span>
                                </div>
                                <div>
                                    <span className="font-bold">Time:</span>
                                    <span className="ml-1 font-normal">
                                        {event.start_time} - {event.end_time}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Optional right spacer to keep center alignment balanced */}
                <div className="w-6" />
            </div>

            {/* Image with Tag */}
            <div className="w-full flex justify-center">
                <div className="relative w-[80vw]">
                    {/* Tag on top-left */}
                    <div
                        className={`absolute lg:top-7 lg:left-7 lg:px-5 lg:py-2.5 top-4 left-4 px-3 py-1.5 rounded-xl inline-flex items-center gap-1 ${
                            isPublic ? "bg-green-500" : "bg-red-500"
                        }`}
                    >
                        <span className="text-white lg:text-xl font-bold leading-snug">
                            {isPublic ? "Public" : "Private"}
                        </span>
                    </div>

                    {/* Event Image */}
                    <div className="w-full aspect-[2.2] object-cover rounded-[20px]">
                        {/* Event Image */}
                        {event.image_url && (
                            <img
                                src={`http://localhost:4000/uploads/events/${event.image_url}`}
                                alt={event.title}
                                className="w-full aspect-[2.2] object-cover rounded-[20px]"
                            />
                        )}
                    </div>
                </div>
            </div>
            <div className="w-[80vw] pt-5 mx-auto lg:text-xl text-justify space-y-5">
                <p>{event.description}</p>

                <p>
                    <span className="text-cyan-500 font-bold">Location:</span>
                    <span className="text-black font-normal">
                        {" "}
                        {event.location}
                    </span>
                </p>

                <p>
                    <span className="text-cyan-500 font-bold">
                        Event Theme:
                    </span>
                    <span className="text-black font-normal">
                        {" "}
                        {event.theme}
                    </span>
                </p>
            </div>

            {/* Organizer info */}
            <div className="w-full flex justify-center bg-white py-5">
                <div className="w-[80vw] bg-cyan-500/5 rounded-[10px] flex flex-col items-center gap-3 px-6 py-4">
                    <div className="text-cyan-500 lg:text-xl font-bold">
                        Organizer
                    </div>

                    <div
                        data-state="Enabled"
                        data-style="Surface"
                        className="min-h-10 px-4 py-1 rounded-[40px] outline-1 outline-cyan-500/30 flex relative justify-center items-center gap-2"
                    >
                        {/* Organizer avatar + username */}
                        <div className="flex items-center gap-2">
                            {organizer.avatar && (
                                <img
                                    src={`http://localhost:4000/uploads/avatars/${organizer.avatar}`}
                                    alt="Organizer's Avatar"
                                    className="w-6 h-6 rounded-full object-cover"
                                />
                            )}

                            <div className="text-black lg:text-xl leading-tight">
                                {isOrganizer
                                    ? organizer.username + " (Me)"
                                    : organizer.username}
                            </div>
                        </div>
                    </div>

                    <div className="text-center space-y-2">
                        <p>
                            <span className="text-black lg:text-xl font-bold">
                                Full name:
                            </span>
                            <span className="text-black lg:text-xl font-normal">
                                {" "}
                                {organizer.name}
                            </span>
                        </p>
                        <p>
                            <span className="text-black lg:text-xl font-bold">
                                Email:
                            </span>
                            <span className="text-black lg:text-xl font-normal">
                                {" "}
                                {organizer.email}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventDetails;
