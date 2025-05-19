import React, {useState, useEffect} from 'react';
import { navigate } from '@/helpers/navigate'
import { EventType } from '@/types/eventTypes';
import { useAppSelector } from '@/hooks/useAuth';
import { requestsApi, notificationApi, groupApi } from '@/constants/api';
import { generatePath } from 'react-router-dom';
import { RoutePath } from '@/constants/route.constants';
import ImageBlock from '@/components/event/EventCard/ImageBlock';
import handleAxiosError from '@/errors/axiosErrors';

// Props interface for the EventCard component
interface EventCardProps {
  event: EventType;
  isAttendee?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { user } = useAppSelector((state) => state.auth);
  const [isAttendee, setIsAttendee] = useState<boolean>(false);

  // Extract user ID if available
  const userId = user?._id;

  useEffect(() => {
    if (!event._id) return;

    const checkIfUserIsAttendee = async () => {
      try {
        const groupRes = await groupApi.get(`/${event._id}`);
        const userIds = groupRes.data.userIds;
        const isAttendee = userIds.some((u: any) => u._id === user?._id);
        setIsAttendee(isAttendee);
      } catch (err) {
        const { message } = handleAxiosError(err);
        alert(message);
      }
    };

    checkIfUserIsAttendee();
  }, [event._id, userId]);

  const handleViewEventDetails = () => {
    navigate(generatePath(RoutePath.EVENT_DETAILS, { id: event._id }));
  };

  // Navigate to the event invitations page (for inviting users)
  const handleInviteUsers = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(generatePath(RoutePath.EVENT_INVITATIONS, { id: event._id }));
  };

  // Handle sending a request to join the event
  const handleRequestToJoin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!event || !user?._id) return;

    try {
      // Step 1: Send the join request to the backend
      const response = await requestsApi.post(
        '/',
        {
          eventId: event._id,
          attendeeId: user._id,
        },
        { withCredentials: true }
      );
      alert('Request sent successfully!');
      console.log('Join Request:', response.data);

      // Step 2: Notify the event organizer about the join request
      const notificationPayload = {
        title: 'New Join Request',
        description: `${user.username} has requested to join your event "${event.title}".`,
        receiverId: event.organizerId,
        event: event._id,
      };

      const notificationRes = await notificationApi.post(
        '/general',
        notificationPayload,
      );

      alert(
        `Notification sent to organizer (${event.organizerId}):` + notificationRes.status
      );
    } catch (error: any) {
      // Handle and display any errors from the API calls
      const { message } = handleAxiosError(error);
      alert(message);
    }
  };

  return (
    <div
      className="w-36 h-48 lg:w-72 lg:h-96 relative group cursor-pointer"
      onClick={handleViewEventDetails}
    >
      {/* Card Background Container */}
      <div className="absolute inset-0 p-2 lg:p-4 bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col z-0">
        {/* Image Block: displays event image and action buttons */}
        <ImageBlock
          event={event}
          userId={userId}
          isAttendee={isAttendee}
          handleInviteUsers={handleInviteUsers}
          handleRequestToJoin={handleRequestToJoin}
          handleViewEventDetails={handleViewEventDetails}
        />

        {/* Title and Description */}
        <div className="flex flex-col justify-start items-start gap-1 lg:gap-2 w-full flex-grow mt-1 overflow-y-hidden">
          <div className="text-xs lg:text-sm font-bold font-sans leading-snug text-neutral-900 truncate w-full">
            {event.title}
          </div>
          <div className="text-[10px] lg:text-xs font-normal font-sans leading-tight text-gray-500 line-clamp-2">
            {event.description}
          </div>
        </div>

        {/* Status and Date */}
        <div className="flex justify-between items-center w-full mt-auto">
          {/* Event status badge */}
          <div className="h-6 lg:h-7 px-1 lg:px-2.5 bg-white rounded-[10px] outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
            <div className="text-cyan-500 text-[10px] lg:text-base font-normal font-sans leading-tight">
              {event.status}
            </div>
          </div>
          {/* Event date */}
          <div className="text-[10px] lg:text-sm font-normal font-sans leading-tight text-gray-700">
            {new Date(event.date).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};
