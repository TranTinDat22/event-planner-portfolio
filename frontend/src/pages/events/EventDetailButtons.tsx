import React from "react";
import { navigate } from "@/helpers/navigate";
import { useAppSelector } from "@/hooks/useAuth";
import { Event } from "@/types/eventTypes";
import { eventsApi, userApi, requestsApi } from "@/constants/api";

interface ButtonProps {
  type: string;
  event?: Event; 

   onClick?: () => void;
}

const EventDetailButtons: React.FC<ButtonProps> = ({ type, event }) => {
  const { user } = useAppSelector((state) => state.auth);

  const isBackButton = type === "Back Button";
  const isEditEventButton = type === "Edit Event";
  const isInviteUserButton = type === "Invite User";
  const isDiscussionButton = type === "Discussion";
  const isDeleteEventButton = type === "Delete";
  const isRequestButton = type === "Request";
  
  const handleEditEvent = (e: React.MouseEvent<HTMLButtonElement>) => {  
    e.stopPropagation();
    if (!event) return;
    navigate(`/event/${event._id}/edit`)
  };
  
  const handleReturn = () => {
    // Navigate to My Events Page
    navigate("/events"); 
  };

  const handleInviteUsers = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!event) return;
    navigate(`/event/${event._id}/invite`);
  };

  const handleDiscussion = () => {
    // Navigate to discussion board
    navigate("/discussions");
  };

  // Not finished
  const handleDeleteEvent = async () => {
    // const confirmDelete = window.confirm(
    //   "Are you sure you want to delete this event?"
    // );
    // if (!confirmDelete) return;
    // try {
    //   await eventsApi.delete(`/${id}`);
    //   alert("Event deleted successfully.");
    //   navigate("/events"); // Redirect after successful deletion
    // } catch (error) {
    //   console.error("Error deleting event:", error);
    //   alert("Failed to delete the event. Please try again.");
    // }
  };

  const handleRequestToJoin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!event || !user?._id) return;
  
    try {
      const response = await requestsApi.post(
        "/",
        {
          event_id: event._id,
          attendee_id: user._id,
        },
        { withCredentials: true }
      );
      alert("Request sent successfully!");
      console.log("Join Request:", response.data);
    } catch (error: any) {
      console.error("Failed to send join request", error);
  
      const message =
        error?.response?.data?.message || "Failed to send join request.";
      alert(message); // This will now show the actual reason from the backend
    }
  };  

  return (
    <>
      {isEditEventButton && (
        <div className="w-[90vw] flex justify-end">
          <button
            onClick={handleEditEvent}
            className="cursor-pointer hover:bg-black/5 hover:px-2 hover:py-1 rounded-[100px] mt-5"
          >
            <div className="flex flex-row justify-center items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
              </svg>

              <span className="text-black text-lg lg:text-xl font-sans">
                Edit Event
              </span>
            </div>
          </button>
        </div>
      )}
      {isBackButton && (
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
      )}
      {isInviteUserButton && (
        <button
          onClick={handleInviteUsers}
          className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 px-2 py-1 lg:px-4 lg:py-3 "
        >
          <div className="flex flex-row justify-center items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#FFFFFF"
              className="size-5 hidden lg:block lg:size-6"
            >
              <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
              <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
            </svg>

            <span className="text-white text-lg lg:text-xl font-sans">
              Invite User
            </span>
          </div>
        </button>
      )}
      {isDiscussionButton && (
        <button
          onClick={handleDiscussion}
          className="cursor-pointer lg:h-14 bg-white rounded-xl active:bg-cyan-600 outline-1 outline-cyan-500 px-2 py-1 lg:px-4 lg:py-3 "
        >
          <div className="flex flex-row justify-center items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#00B4D8"
              className="size-5 hidden lg:block lg:size-6"
            >
              <path
                fill-rule="evenodd"
                d="M5.337 21.718a6.707 6.707 0 0 1-.533-.074.75.75 0 0 1-.44-1.223 3.73 3.73 0 0 0 .814-1.686c.023-.115-.022-.317-.254-.543C3.274 16.587 2.25 14.41 2.25 12c0-5.03 4.428-9 9.75-9s9.75 3.97 9.75 9c0 5.03-4.428 9-9.75 9-.833 0-1.643-.097-2.417-.279a6.721 6.721 0 0 1-4.246.997Z"
                clip-rule="evenodd"
              />
            </svg>

            <span className="text-cyan-500 text-lg lg:text-xl font-sans">
              Discussion Board
            </span>
          </div>
        </button>
      )}
      {isDeleteEventButton && (
        <button
          onClick={handleDeleteEvent}
          className="cursor-pointer bg-white rounded-xl outline-1 outline-red-500 px-2 py-1 mt-3 lg:mt-0 lg:px-4 lg:py-3 w-full lg:w-auto lg:ml-auto lg:h-14"
        >
          <div className="text-red-500 text-lg lg:text-xl font-sans">
            Delete Event
          </div>
        </button>
      )}
      {isRequestButton && <button
            onClick={handleRequestToJoin}
            className="cursor-pointer lg:h-14 bg-cyan-500 rounded-xl active:bg-cyan-600 px-2 py-1 lg:px-4 lg:py-3"
          >
            <div className="flex flex-row justify-center items-center  gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#FFFFFF"
                className="size-5 hidden lg:block lg:size-6"
              >
                <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
              </svg>

              <span className="text-white text-lg lg:text-xl font-sans">
                Request to Join
              </span>
            </div>
          </button>}
    </>
  );
};

export default EventDetailButtons;
