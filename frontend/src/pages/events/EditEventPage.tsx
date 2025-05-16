// src/pages/events/EditEventPage.tsx
import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    eventsApi,
    notificationApi,
    requestsApi,
    groupApi,
} from "@/constants/api";
import { Event } from "@/types/eventTypes";
import { RoutePath } from "@/constants/route.constants";
import { generatePath } from "react-router-dom";

export default function EditEventPage() {
    const { id } = useParams<{ id: string }>();
    const [event, setEvent] = useState<Event | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        if (!id) return;

        // Fetch the event data and avoid modifying invitations and requests when editing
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
                    date: e.date.split("T")[0],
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

    const handleChange = (
        e: ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        try {
            // 1. Update the event
            await eventsApi.patch(`/${id}`, form, { withCredentials: true });

            // 2. Get group info to find attendees
            const groupResponse = await groupApi.get(`/${id}`, {
                withCredentials: true,
            });
            const group = groupResponse.data;
            const attendees = (group.user_ids || []).filter(
                (user: any) => user._id !== event?.organizer_id
            );

            // 3. Send notifications to attendees (via /api/notification/update/)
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

            await Promise.all(notifications);

            alert("Event updated and attendees notified.");
            navigate(generatePath(RoutePath.EVENT_DETAILS, { id }));
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || "Failed to save.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Loading event…</p>;
    if (error) return <p className="text-red-600">{error}</p>;

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Edit Event</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-medium">Title</label>
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block font-medium">Location</label>
                    <select
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                    >
                        <option value="">Select…</option>
                        <option>Ho Chi Minh</option>
                        <option>Ha Noi</option>
                    </select>
                </div>

                <div>
                    <label className="block font-medium">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block font-medium">Start Time</label>
                        <input
                            type="time"
                            name="startTime"
                            value={form.startTime}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-medium">End Time</label>
                        <input
                            type="time"
                            name="endTime"
                            value={form.endTime}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block font-medium">Theme</label>
                    <input
                        name="theme"
                        value={form.theme}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block font-medium">Type</label>
                        <select
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        >
                            <option value="Public">Public</option>
                            <option value="Private">Private</option>
                        </select>
                    </div>
                    <div>
                        <label className="block font-medium">Status</label>
                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        >
                            <option>Coming Soon</option>
                            <option>Ongoing</option>
                            <option>Completed</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block font-medium">Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        rows={4}
                    />
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className={`w-full py-2 rounded text-white ${
                        saving ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                >
                    {saving ? "Saving…" : "Save Changes"}
                </button>
            </form>
        </div>
    );
}
