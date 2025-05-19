import '@/pages/events/event.css';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAuth';
import Banner from '@/components/layout/Banner';
import EventDetailButtons from '@/components/event/EventDetailButtons';
import {
  eventsApi,
  userApi,
  requestsApi,
  invitationsApi,
  groupApi,
  notificationApi,
} from '@/constants/api';
import { Event } from '@/types/eventTypes';
import AttendeeTable from '@/components/event/AttendeeTable';
import handleAxiosError from '@/errors/axiosErrors';
import CalendarIconCircle from '@/components/common/CalendarIconCircle';
import DateTimeText from '@/components/common/DatenTimeText';

const EventDetails = () => {
  // Get event ID from URL params
  const { id } = useParams();
  // Get current user from Redux store
  const { user } = useAppSelector((state) => state.auth);

  // State for event details, organizer, attendee status, invitations, and requests
  const [event, setEvent] = useState<Event | null>(null);
  const [organizer, setOrganizer] = useState<any>(null);
  // const [avatar, setAvatar] = useState<string | null>(null);
  const [isAttendee, setIsAttendee] = useState<boolean>(false);
  const [invitations, setInvitations] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);

  // Fetch invitations for this event
  const fetchInvitations = async () => {
    try {
      const invitationsRes = await invitationsApi.get(`/event/${id}`, {
        withCredentials: true,
      });

      console.log('Fetched invitations:', invitationsRes.data);
      setInvitations(invitationsRes.data);
    } catch (err) {
      console.error('Failed to fetch invitations:', err);
      setInvitations([]);
    }
  };

  // Fetch join requests for this event
  const fetchRequests = async () => {
    try {
      const requestsRes = await requestsApi.get(`/event/${id}`, {
        withCredentials: true,
      });

      console.log('Fetched requests:', requestsRes.data);
      setRequests(requestsRes.data);
    } catch (err) {
      console.error('Failed to fetch requests:', err);
      setRequests([]);
    }
  };

  useEffect(() => {
    if (!id) return;

    // Fetch event details and organizer info
    const getEventAndOrganizer = async () => {
      try {
        const eventRes = await eventsApi.get(`/${id}`);
        console.log(eventRes.data);
        setEvent(eventRes.data);
        console.log(eventRes);
        const organizerRes = await userApi.get(
          `/id/${eventRes.data.organizerId._id}`
        );
        setOrganizer(organizerRes.data);
      } catch (err) {
        const { message } = handleAxiosError(err);
        alert(message);
      }
    };

    // Check if current user is an attendee of this event
    const checkIfUserIsAttendee = async () => {
      try {
        const groupRes = await groupApi.get(`/${id}`);
        const userIds = groupRes.data.userIds;
        const isAttendee = userIds.some((u: any) => u._id === user?._id);
        setIsAttendee(isAttendee);
      } catch (err) {
        const { message } = handleAxiosError(err);
        alert(message);
      }
    };

    // Fetch all necessary data on mount or when id/user changes
    fetchInvitations();
    fetchRequests();
    getEventAndOrganizer();
    checkIfUserIsAttendee();
  }, [id, user?._id]);

  // Show loading states
  if (!event) return <div className="text-center mt-8">Loading event...</div>;
  if (!organizer)
    return <div className="text-center mt-8">Loading organizer...</div>;

  // Determine event type and user role
  const isPublic = event.type === 'Public';
  const isOrganizer = user?._id === organizer._id;

  // Handle RSVP status change for requests (accept/decline)
  const handleRSVPStatusChange = async (requestId: any, decision: any, userId: any) => {
    try {
      // Step 1: Update request status
      await requestsApi.patch(
        `/${requestId}/${decision}`,
        {},
        { withCredentials: true }
      );

      // Step 2: If accepted, add the user to the group
      if (decision === 'accept') {
        await groupApi.post(
          '/add-user',
          { eventId: id, userId: userId },
          { withCredentials: true }
        );
      }

      // Step 3: Send notification to the attendee
      const notificationPayload = {
        title: 'Join Request Update',
        description:
          decision === 'accept'
            ? `Your request to join the event has been accepted!`
            : `Your request to join the event has been declined.`,
        receiverId: userId,
        event: id,
      };

      const notificationRes = await notificationApi.post(
        '/general',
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
          decision === 'accept' ? 'accepted' : 'declined'
        } the request.`
      );
      fetchRequests();
    } catch (err) {
      console.error('Error updating RSVP or sending notification:', err);
      alert('Failed to update RSVP status.');
    }
  };

  return (
    <section className="event-details-container">
      {/* Banner/Header */}
      <Banner title="View Event Details" />
      {/* Edit Event Button (Organizer only) */}
      {isOrganizer && <EventDetailButtons type="Edit Event" event={event} />}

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
            {isOrganizer ? '(Organizer)' : '(Attendee)'}
          </div>

          {/* Date & Time */}
          <div className="w-full flex justify-center">
            <div className="event-date-time px-6 inline-flex items-center gap-6">
              {/* Calendar Icon Circle */}
              <CalendarIconCircle />

              {/* Date and Time Text */}
              <DateTimeText event={event} />
            </div>
          </div>
        </div>

        {/* Optional right spacer to keep center alignment balanced */}
        <div className="w-6" />
      </div>

      {/* Event Image with Public/Private Tag */}
      <div className="w-full flex justify-center">
        <div className="relative w-[80vw]">
          {/* Tag on top-left */}
          <div
            className={`absolute lg:top-7 lg:left-7 lg:px-5 lg:py-2.5 top-4 left-4 px-3 py-1.5 rounded-xl inline-flex items-center gap-1 ${
              isPublic ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            <span className="text-white lg:text-xl font-bold leading-snug">
              {isPublic ? 'Public' : 'Private'}
            </span>
          </div>

          {/* Event Image */}
          <div className="w-full aspect-[2.2] object-cover rounded-[20px]">
            <img
              src={event.imageUrl}
              loading="lazy"
              alt={event.title}
              className="w-full aspect-[2.2] object-cover rounded-[20px]"
            />
          </div>
        </div>
      </div>

      {/* Event Description, Location, Theme */}
      <div className="w-[80vw] pt-5 mx-auto lg:text-xl text-justify space-y-5">
        <p>
          <span className="text-cyan-500 font-bold">Description:</span>
          <span className="text-black font-normal"> {event.description}</span>
        </p>

        <p>
          <span className="text-cyan-500 font-bold">Location:</span>
          <span className="text-black font-normal"> {event.location}</span>
        </p>

        <p>
          <span className="text-cyan-500 font-bold">Event Theme:</span>
          <span className="text-black font-normal"> {event.theme}</span>
        </p>
      </div>

      {/* Organizer info */}
      <div className="w-full flex justify-center bg-white py-5">
        <div className="w-[80vw] bg-cyan-500/5 rounded-[10px] flex flex-col items-center gap-3 px-6 py-4">
          <div className="text-cyan-500 lg:text-xl font-bold">Organizer</div>

          <div className="min-h-10 px-4 py-1 rounded-[40px] outline-1 outline-cyan-500/30 flex relative justify-center items-center gap-2">
            {/* Organizer avatar + username */}
            <div className="flex items-center gap-2">
              {organizer.avatar && (
                <img
                  src={organizer.avatar}
                  loading="lazy"
                  alt="Organizer's Avatar"
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              <div className="text-black lg:text-xl leading-tight">
                {isOrganizer
                  ? organizer.username + ' (Me)'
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
                {' '}
                {organizer.name}
              </span>
            </p>
            <p>
              <span className="text-black lg:text-xl font-bold">Email:</span>
              <span className="text-black lg:text-xl font-normal">
                {' '}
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
          <AttendeeTable eventType="Private" invitations={invitations} />
        </div>
      )}

      {/* Action Buttons */}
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
        {/* Request to Join Event button (for non-attendee, non-organizer, public events) */}
        {!isOrganizer && isPublic && !isAttendee && (
          <EventDetailButtons type="Request" event={event} />
        )}
        {/* Discussion Button for Official Attendee */}
        {!isOrganizer && isAttendee && <EventDetailButtons type="Discussion" />}
      </div>
    </section>
  );
};

export default EventDetails;
