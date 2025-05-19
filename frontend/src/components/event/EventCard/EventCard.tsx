// import React, { useState, useEffect } from 'react';
// import { EventType } from '@/types/eventTypes';
// import { useAppSelector } from '@/hooks/useAuth';
// import { requestsApi, groupApi, notificationApi } from '@/constants/api';
// import { generatePath } from 'react-router-dom';
// import { RoutePath } from '@/constants/route.constants';
// import ImageBlock from '@/components/event/EventCard/ImageBlock';
// import { navigate } from '@/helpers/navigate';

// interface EventCardProps {
//   event: EventType;
// }

// // EventCard displays a summary card for a given event
// export const EventCard: React.FC<EventCardProps> = ({ event }) => {
//   // Get current user from Redux store
//   const { user } = useAppSelector((state) => state.auth);
//   const [isAttendee, setIsAttendee] = useState<boolean>(false);

//   const userId = user?._id;

//   // Check if the current user is an attendee of the event
//   useEffect(() => {
//     if (!event._id) return;

//     const checkIfUserIsAttendee = async () => {
//       try {
//         const groupRes = await groupApi.get(`/${event._id}`);

//         if (!groupRes.data || !Array.isArray(groupRes.data.userIds)) {
//           // Handle missing or malformed group data
//           console.warn('Group data is missing or malformed:', groupRes.data);
//           setIsAttendee(false);
//           return;
//         }

//         const userIds = groupRes.data.userIds;
//         // Check if user is in the attendee list
//         const isAttendee = userIds.some((u: any) => u._id === user?._id);
//         setIsAttendee(isAttendee);
//       } catch (err) {
//         // Handle API errors
//         console.error('Error checking attendee status:', err);
//         setIsAttendee(false);
//       }
//     };
//     checkIfUserIsAttendee();
//   }, [event._id, user?._id]);

//   // Navigate to event details page
//   const handleViewEventDetails = () => {
//     navigate(generatePath(RoutePath.EVENT_DETAILS, { id: event._id }));
//   };

//   // Handle join request for the event
//   const handleRequestToJoin = async (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (!event || !user?._id) return;

//     try {
//       // Step 1: Send the join request
//       const response = await requestsApi.post(
//         '/',
//         {
//           eventId: event._id,
//           attendeeId: user._id,
//         },
//         { withCredentials: true }
//       );
//       alert('Request sent successfully!');
//       console.log('Join Request:', response.data);

//       // Step 2: Notify the event organizer
//       const notificationPayload = {
//         title: 'New Join Request',
//         description: `${user.username} has requested to join your event "${event.title}".`,
//         receiverId: event.organizerId,
//         event: event._id,
//       };

//       const notificationRes = await notificationApi.post(
//         '/general',
//         notificationPayload,
//         { withCredentials: true }
//       );

//       console.log(
//         `Notification sent to organizer (${event.organizerId}):`,
//         notificationRes.status
//       );
//     } catch (error: any) {
//       // Handle errors for join request or notification
//       console.error('Failed to send join request or notification:', error);

//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         'Failed to send join request.';
//       alert(message);
//     }
//   };

//   // Navigate to event invitations page
//   const handleInviteUsers = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     navigate(generatePath(RoutePath.EVENT_INVITATIONS, { id: event._id }));
//   };

//   return (
//     <div
//       className="w-36 h-48 lg:w-72 lg:h-96 relative group cursor-pointer"
//       onClick={handleViewEventDetails}
//     >
//       {/* Card Background Container */}
//       <div className="absolute inset-0 p-2 lg:p-4 bg-white/70 rounded-[10px] shadow-[5px_5px_10px_rgba(0,0,0,0.15)] outline-1 outline-offset-[-1px] outline-cyan-500/30 flex flex-col z-0">
//         {/* Event image and action buttons */}
//         <ImageBlock
//           event={event}
//           userId={userId}
//           isAttendee={isAttendee}
//           handleInviteUsers={handleInviteUsers}
//           handleRequestToJoin={handleRequestToJoin}
//           handleViewEventDetails={handleViewEventDetails}
//         />

//         {/* Title and Description */}
//         <div className="flex flex-col justify-start items-start gap-1 lg:gap-2 w-full flex-grow mt-1">
//           <div className="text-xs lg:text-sm font-bold font-sans leading-snug text-neutral-900 truncate w-full">
//             {event.title}
//           </div>
//           <div className="text-[10px] lg:text-xs font-normal font-sans leading-tight text-gray-500 line-clamp-2">
//             {event.description}
//           </div>
//         </div>

//         {/* Status and Date */}
//         <div className="flex justify-between items-center w-full mt-auto">
//           <div className="h-6 lg:h-7 px-1 lg:px-2.5 bg-white rounded-[10px] outline outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
//             <div className="text-cyan-500 text-[10px] lg:text-base font-normal font-sans leading-tight">
//               {event.status}
//             </div>
//           </div>
//           <div className="text-[10px] lg:text-sm font-normal font-sans leading-tight text-gray-700">
//             {new Date(event.date).toLocaleDateString()}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, {useState, useEffect} from 'react';
import { navigate } from '@/helpers/navigate'
import { EventType } from '@/types/eventTypes';
import { useAppSelector } from '@/hooks/useAuth';
import { requestsApi, notificationApi, groupApi } from '@/constants/api';
import { generatePath } from 'react-router-dom';
import { RoutePath } from '@/constants/route.constants';
import ImageBlock from './ImageBlock';
import handleAxiosError from '@/errors/axiosErrors';

interface EventCardProps {
  event: EventType;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { user } = useAppSelector((state) => state.auth);
  const [isAttendee, setIsAttendee] = useState<boolean>(false);

  const isPublic = event.type === 'Public';
  const userId = user?._id;
  const isOrganizer = event.organizerId === userId;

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

  const handleInviteUsers = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(generatePath(RoutePath.EVENT_INVITATIONS, { id: event._id }));
  };

  const handleRequestToJoin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!event || !user?._id) return;

    try {
      // Step 1: Send the join request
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

      // Step 2: Notify the event organizer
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
        {/* Image Block */}
        {/* Event image and action buttons */}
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
          <div className="h-6 lg:h-7 px-1 lg:px-2.5 bg-white rounded-[10px] outline-1 outline-offset-[-1px] outline-black/10 inline-flex justify-center items-center gap-[3px]">
            <div className="text-cyan-500 text-[10px] lg:text-base font-normal font-sans leading-tight">
              {event.status}
            </div>
          </div>
          <div className="text-[10px] lg:text-sm font-normal font-sans leading-tight text-gray-700">
            {new Date(event.date).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};
