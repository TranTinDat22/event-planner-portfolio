import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import axios from "axios";
import Banner from "@/components/layout/Banner";

const AddUserToEvent = () => {
  const { id: eventId } = useParams();
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const [event, setEvent] = useState<any>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4000/api/events/${eventId}`,
          {
            withCredentials: true,
          }
        );
        setEvent(response.data);
      } catch (err) {
        console.error("Failed to fetch event", err);
      }
    };

    if (eventId) {
      fetchEvent();
    }
  }, [eventId]);

  const handleUsernameChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputUsername = e.target.value;
    setUsername(inputUsername);

    if (inputUsername) {
      setLoading(true);
      try {
        const encodedUsername = encodeURIComponent(inputUsername);
        const response = await axios.get(
          `http://localhost:4000/api/users/username/${encodedUsername}`,
          { withCredentials: true }
        );

        setUserId(response.data._id);
        setMessage("");
      } catch (err: any) {
        if (err.response?.status === 404) {
          setMessage("User not found");
        } else {
          setMessage("Error occurred while fetching user.");
        }
        setUserId("");
      } finally {
        setLoading(false);
      }
    } else {
      setMessage("");
      setUserId("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId) {
      setMessage("Please select a valid user");
      return;
    }

    try {
      // 1. Check if the user is already in the group
      const groupRes = await axios.get(
        `http://localhost:4000/api/groups/${eventId}`,
        { withCredentials: true }
      );

      const isAlreadyAttendee = groupRes.data.userIds.some(
        (u: any) => u._id === userId
      );

      if (isAlreadyAttendee) {
        setMessage("This user is already an attendee of the event.");
        return;
      }

      // 2. Check if an invitation already exists
      const existingInvitesRes = await axios.get(
        `http://localhost:4000/api/invitation/event/${eventId}`,
        { withCredentials: true }
      );

      const existingInvite = existingInvitesRes.data.find(
        (invitation: any) => invitation.receiverId._id === userId
      );

      if (existingInvite) {
        if (existingInvite.rsvpStatus !== "pending") {
          setMessage("This user has already responded to the invitation.");
          return;
        } else {
          setMessage("Invitation already sent and awaiting response.");
          return;
        }
      }

      // 3. Send new invitation
      const response = await axios.post(
        "http://localhost:4000/api/invitation/",
        {
          event: eventId,
          receiverId: userId,
          title: `Invitation from ${user?.name}`,
          description: `${user?.name} invites you to the ${event?.title}`,
        },
        { withCredentials: true }
      );
      setIsSuccess(true);
      setMessage("User successfully invited to the event.");
      console.log("Updated Group:", response.data);
    } catch (err: any) {
      setMessage(
        "Failed to add user: " +
          (err.response?.data?.error || `${err.response?.data?.error}`)
      );
    }
  };

  return (
    <div className="flex flex-col items-center bg-gray-50 min-h-screen">
      {/* Banner - Navbar */}
      <Banner title="Invitations" />

      {/* Form container */}
      <div className="max-w-3xl mx-auto mt-12 bg-white shadow-lg rounded-2xl p-10 border border-gray-200">
        <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
          Invite a User to Event
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={handleUsernameChange}
              placeholder="Enter username"
              className="w-full px-6 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {loading && (
            <p className="text-sm text-blue-500 animate-pulse">Searching...</p>
          )}
          {message && isSuccess ? (
            <p className="text-sm text-center text-green-600 font-medium">
              {message}
            </p>
          ) : message && (
            <p className="text-sm text-center text-red-600 font-medium">
              {message}
            </p>
          ) }

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
            disabled={loading || !userId}
          >
            Send Invitation
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUserToEvent;
