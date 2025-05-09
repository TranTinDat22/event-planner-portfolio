import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import axios from "axios";
import { describe } from "node:test";

const AddUserToEvent = () => {
  const { id: eventId } = useParams();
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const [event, setEvent] = useState<any>(null);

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
      const response = await axios.post(
        "http://localhost:4000/api/invitation/",
        {
          event: eventId,
          receiverId: userId,
          title: `invitation from ${user?.name} `,
          description: `${user?.name} invites you to the ${event?.title} `,
        },
        { withCredentials: true }
      );

      setMessage("User successfully invites to the event.");
      console.log("Updated Group:", response.data);
    } catch (err: any) {
      setMessage(
        "Failed to add user: " +
          (err.response?.data?.error || `${err.response?.data?.error}`)
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Invite User to Event</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Username:</label>
          <input
            type="text"
            value={username}
            onChange={handleUsernameChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        {loading && <p className="text-sm text-gray-500">Loading user...</p>}
        {message && <p className="mt-4 text-sm">{message}</p>}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          disabled={loading || !userId}
        >
          Make an invitation
        </button>
      </form>
    </div>
  );
};

export default AddUserToEvent;
