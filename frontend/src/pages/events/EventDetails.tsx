import "@/pages/events/event.css";
import { navigate } from "@/helpers/navigate";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppSelector } from "@/hooks/useAuth";
import Banner from "@/components/layout/Banner";
import EventDetailButtons from "./EventDetailButtons";
import {
    eventsApi,
    userApi,
    requestsApi,
    invitationsApi,
    groupApi,
    notificationApi,
} from "@/constants/api";
import { Event } from "@/types/eventTypes";
import AttendeeTable from "./AttendeeTable";

const EventDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const { user } = useAppSelector((state) => state.auth);
    const [event, setEvent] = useState<Event | null>(null);
    const [organizer, setOrganizer] = useState<any>(null);
    const [isAttendee, setIsAttendee] = useState<boolean>(false);
    const [invitations, setInvitations] = useState<any[]>([]);
    const [requests, setRequests] = useState<any[]>([]);

    const fetchInvitations = async () => {
        try {
            const invitationsRes = await invitationsApi.get(`/event/${id}`, {
                withCredentials: true,
            });

            console.log("Fetched invitations:", invitationsRes.data);
            setInvitations(invitationsRes.data);
        } catch (err) {
            console.error("Failed to fetch invitations:", err);
            setInvitations([]);
        }
    };

    const fetchRequests = async () => {
        try {
            const requestsRes = await requestsApi.get(`/event/${id}`, {
                withCredentials: true,
            });

            console.log("Fetched requests:", requestsRes.data);
            setRequests(requestsRes.data);
        } catch (err) {
            console.error("Failed to fetch requests:", err);
            setRequests([]);
        }
    };

    useEffect(() => {
        if (!id) return;

        const getEventAndOrganizer = async () => {
            try {
                const eventRes = await eventsApi.get(`/${id}`);
                setEvent(eventRes.data);

                const organizerRes = await userApi.get(
                    `/id/${eventRes.data.organizerId}`
                );
                setOrganizer(organizerRes.data);
            } catch (err) {
                console.error(err);
            }
        };

        const checkIfUserIsAttendee = async () => {
            try {
                const groupRes = await groupApi.get(`/${id}`);
                const userIds = groupRes.data.user_ids;
                const isAttendee = userIds.some(
                    (u: any) => u._id === user?._id
                );
                setIsAttendee(isAttendee);
            } catch (err) {
                console.error("Error checking attendee status:", err);
            }
        };

        fetchInvitations();
        fetchRequests();
        getEventAndOrganizer();
        checkIfUserIsAttendee();
    }, [id, user?._id]);

    if (!event) return <div className="text-center mt-8">Loading event...</div>;
    if (!organizer)
        return <div className="text-center mt-8">Loading organizer...</div>;

    const isPublic = event.type === "Public";
    const isOrganizer = user?._id === organizer._id;

    const handleRSVPStatusChange = async (
        requestId: any,
        decision: any,
        userId: any
    ) => {
        try {
            // Step 1: Update request status
            await requestsApi.patch(
                `/${requestId}/${decision}`,
                {},
                { withCredentials: true }
            );

            // Step 2: If accepted, add the user to the group
            if (decision === "accept") {
                await groupApi.post(
                    "/add-user",
                    { event_id: id, user_id: userId },
                    { withCredentials: true }
                );
            }

            // Step 3: Send notification to the attendee
            const notificationPayload = {
                title: "Join Request Update",
                description:
                    decision === "accept"
                        ? `Your request to join the event has been accepted!`
                        : `Your request to join the event has been declined.`,
                receiverId: userId,
                event: id,
            };

            const notificationRes = await notificationApi.post(
                "/general",
                notificationPayload,
                { withCredentials: true }
            );

            console.log(
                `RSVP notification sent to user (${userId}):`,
                notificationRes.status
            );

            // Step 4: UI feedback and refresh
            alert(
                `You have ${
                    decision === "accept" ? "accepted" : "declined"
                } the request.`
            );
            fetchRequests();
        } catch (err) {
            console.error("Error updating RSVP or sending notification:", err);
            alert("Failed to update RSVP status.");
        }
    };

    return (
        <section className="event-details-container">
            <Banner title="View Event Details" />
            {/* Edit Event Button */}
            {isOrganizer && (
                <EventDetailButtons type="Edit Event" event={event} />
            )}

            <div className="event-detail-header">
                {/* Back Button */}
                <EventDetailButtons type="Back Button" />

                <div className="flex flex-col items-center space-y-1">
                    {/* Title and Tag Grouped */}
                    <div className="event-title-container">
                        <div className="event-title">{event.title}</div>
                        <span className="event-status-tag">{event.status}</span>
                    </div>

                    {/* User Role */}
                    <div className="user-role text-center">
                        {isOrganizer ? "(Organizer)" : "(Attendee)"}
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
                                        {event.startTime} - {event.endTime}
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
                        {event.imageUrl && (
                            <img
                                src={`http://localhost:4000/uploads/events/${event.imageUrl}`}
                                alt={event.title}
                                className="w-full aspect-[2.2] object-cover rounded-[20px]"
                                crossOrigin="anonymous"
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

                    <div className="min-h-10 px-4 py-1 rounded-[40px] outline-1 outline-cyan-500/30 flex relative justify-center items-center gap-2">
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

            {/* Attendee Table for Organizer */}
            {isOrganizer && isPublic && (
                <div className="w-[80vw] mx-auto mb-5">
                    <AttendeeTable
                        eventType="Public"
                        invitations={invitations}
                        requests={requests}
                        onRSVPStatusChange={handleRSVPStatusChange}
                    />
                </div>
            )}
            {isOrganizer && !isPublic && (
                <div className="w-[80vw] mx-auto mb-5">
                    <AttendeeTable
                        eventType="Private"
                        invitations={invitations}
                    />
                </div>
            )}

            {/* Buttons */}
            <div className="w-[80vw] mx-auto space-y-5 mb-5">
                {isOrganizer && (
                    <div className="flex flex-wrap gap-2 lg:flex-nowrap">
                        {/* Invite User Button */}
                        <EventDetailButtons type="Invite User" event={event} />

                        {/* Discussion Button */}
                        <EventDetailButtons type="Discussion" />

                        {/* Delete Event button */}
                        <EventDetailButtons type="Delete" event={event} />
                    </div>
                )}
                {/* Request to Join Event button */}
                {!isOrganizer && isPublic && !isAttendee && (
                    <EventDetailButtons type="Request" event={event} />
                )}
                {/* Discussion Button for Official Attendee */}
                {!isOrganizer && isAttendee && (
                    <EventDetailButtons type="Discussion" />
                )}
            </div>
        </section>
    );
};

export default EventDetails;
