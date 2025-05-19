// src/pages/events/EditEventPage.tsx
import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useParams } from "react-router-dom";
import { navigate } from "@/helpers/navigate";
import {
  eventsApi,
  notificationApi,
  requestsApi,
  groupApi,
  discussionApi,
} from "@/constants/api";
import { Event } from "@/types/eventTypes";
import { RoutePath } from "@/constants/route.constants";
import { generatePath } from "react-router-dom";
import EditEventForm from "@/components/event/EditEventForm";

// EditEventPage allows users to edit an existing event and notifies attendees of updates.
export default function EditEventPage() {
  // Get event ID from route parameters
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);

  // Fetch the event data for internal use (e.g., organizerId)
  useEffect(() => {
    if (!id) return;

    const fetchEvent = async () => {
      try {
        const eventRes = await eventsApi.get(`/${id}`);
        setEvent(eventRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvent();
  }, [id]);

  // Local form state for editing event details
  const [form, setForm] = useState<{
    title: string;
    location: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    theme: string;
    type: string;
    status: string;
  }>({
    title: "",
    location: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    theme: "",
    type: "",
    status: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch event data and populate the form fields
  useEffect(() => {
    if (!id) return;
    eventsApi
      .get<Event>(`/${id}`)
      .then((res) => {
        const e = res.data;
        setForm({
          title: e.title,
          location: e.location,
          description: e.description,
          date: e.date.split("T")[0], // Format date for input
          startTime: e.startTime,
          endTime: e.endTime,
          theme: e.theme,
          type: e.type,
          status: e.status,
        });
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load event.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Handle form field changes
  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  // Handle form submission to update the event and notify attendees
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      // 1. Update the event details
      await eventsApi.patch(`/${id}`, form, { withCredentials: true });

      // 2. Update the related discussion (if any)
      await discussionApi.patch(
        `/${id}`,
        {
          title: form.title,
          content: form.description,
        },
        { withCredentials: true }
      );

      // 3. Get group info to find attendees (excluding organizer)
      const groupResponse = await groupApi.get(`/${id}`, {
        withCredentials: true,
      });
      const group = groupResponse.data;
      const attendees = (group.userIds || []).filter(
        (user: any) => user._id !== event?.organizerId
      );

      // 4. Send notifications to all attendees about the update
      const notifications = attendees.map((user: any) => {
        const payload = {
          title: "Event Updated",
          description: `The event "${form.title}" has been updated. Please check the new details.`,
          receiverId: user._id,
          event: id, // Link the event ID
        };

        return notificationApi
          .post(`/update/`, payload, { withCredentials: true })
          .then((res) => {
            console.log(
              `Notification sent to ${user._id}:`,
              res.status
            );
          })
          .catch((err) => {
            console.error(
              `Failed to notify ${user._id}:`,
              err.response?.data || err.message
            );
          });
      });

      // Wait for all notifications to be sent
      await Promise.all(notifications);

      alert("Event updated and attendees notified.");
      // Redirect to the event details page
      navigate(generatePath(RoutePath.EVENT_DETAILS, { id }));
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  // Show loading or error states
  if (loading) return <p>Loading event…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  // Render the edit event form
  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Event</h1>

      <EditEventForm
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        saving={saving}
      />
    </div>
  );
}
