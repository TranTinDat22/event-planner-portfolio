import { useState, ChangeEvent } from "react";
import axios from "axios";
import { discussionApi } from "../constants/api";
import handleAxiosError from "../errors/axiosErrors";

// Define a Theme enum
export enum EventTheme {
  Party = "Party",
  Meeting = "Meeting",
  Conference = "Conference",
  Webinar = "Webinar",
  Other = "Other",
}

// Type definitions included here
export interface EventData {
  title: string;
  location: string;
  description: string;
  startTime: string;
  endTime: string;
  date: string;
  theme: EventTheme;
  type: "Public" | "Private";
  status?: "Ongoing" | "Completed" | "Coming Soon";
  imageUrl?: string;
  imageFile?: File;
  attendees?: string[];
}

interface ValidationErrors {
  [key: string]: string;
}

interface UseEventFormOptions {
  organizerId: string;
  onSuccess?: (createdId: string) => void;
}

export function useEventForm({ organizerId, onSuccess }: UseEventFormOptions) {
  const [step, setStep] = useState<number>(1);
  const [data, setData] = useState<EventData>({
    title: "",
    location: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    theme: EventTheme.Other,
    type: "Public",
    status: "Coming Soon",
    imageUrl: "",
    imageFile: undefined,
    attendees: [],
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setData((prev) => ({ ...prev, imageFile: file }));
  };

  const validateStep1 = () => {
    const newErrors: ValidationErrors = {};
    if (!data.title.trim()) newErrors.title = "Event name is required";
    if (!data.location.trim()) newErrors.location = "Location is required";
    if (!data.date.trim()) newErrors.date = "Date is required";
    if (!data.description.trim())
      newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: ValidationErrors = {};
    if (!data.startTime) newErrors.startTime = "Start time is required";
    if (!data.endTime) newErrors.endTime = "End time is required";
    if (!data.type) newErrors.type = "Type is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep1()) setStep(2);
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const submit = async () => {
    if (!validateStep2()) return;
    setLoading(true);
    setError("");

    const form = new FormData();
    const {
      title,
      location,
      description,
      date,
      startTime,
      endTime,
      type,
      theme,
      status,
      imageFile,
    } = data;

    form.append("title", title);
    form.append("location", location);
    form.append("description", description);
    form.append("date", date);
    form.append("startTime", startTime);
    form.append("endTime", endTime);
    form.append("type", type);
    form.append("theme", theme || "");
    form.append("status", status || "");
    form.append("organizerId", organizerId);
    if (imageFile) form.append("events", imageFile);

    try {
      const res = await axios.post("http://localhost:4000/api/events/", form, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      interface CreatedEventResponse {
        _id: string;
        imageUrl: string;
      }

      const created = res.data as CreatedEventResponse;

      console.log("title: ", title);
      console.log("eventId: ", created._id);

      await discussionApi.post(
        "/",
        {
          title: title,
          eventId: created._id,
          content: description,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Created discussion: \n", res);

      setData((prev) => ({
        ...prev,
        imageUrl: created.imageUrl,
        imageFile: undefined,
      }));

      await axios.post(
        "http://localhost:4000/api/groups/",
        {
          eventId: created._id, // Event ID
          userIds: [organizerId], // Include organizer and attendees
        },
        { withCredentials: true }
      );

      await discussionApi.post(
        "/",
        {
          eventId: created._id,
          title: title,
          content: description,
        },
        { withCredentials: true }
      );

      onSuccess?.(created._id);
    } catch (err: any) {
      const { message } = handleAxiosError(err);
      setError(message);
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    step,
    data,
    errors,
    loading,
    error,
    nextStep,
    prevStep,
    handleChange,
    handleFileChange,
    submit,
  };
}
