import { useState, ChangeEvent } from "react";
import { discussionApi, eventsApi, groupApi } from "@/constants/api";
import handleAxiosError from "@/errors/axiosErrors";
import { convertToBase64 } from "@/helpers/base64";
import { EventData } from "@/types/eventTypes";
import { EventTheme } from "@/enums/event.enums";

// Interface for validation errors
interface ValidationErrors {
  [key: string]: string;
}

// Options for the useEventForm hook
interface UseEventFormOptions {
  organizerId: string;
  onSuccess?: (createdId: string) => void;
}

// Custom hook for managing event form state and logic
export function useEventForm({ organizerId, onSuccess }: UseEventFormOptions) {
  // Step in the multi-step form
  const [step, setStep] = useState<number>(1);

  // Form data state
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
    attendees: [],
  });

  // Validation errors state
  const [errors, setErrors] = useState<ValidationErrors>({});

  // Loading and error states for async actions
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  // Handle input changes for text/select fields
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file input changes (for image upload)
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 100KB limit based on backend
      const maxSizeInKB = 100;
      const maxSizeInBytes = maxSizeInKB * 1024;

      if (file.size > maxSizeInBytes) {
        const sizeInKB = (file.size / 1024).toFixed(2);
        alert(
          `Image too large! Your image is ${sizeInKB}KB. Maximum allowed is ${maxSizeInKB}KB.`
        );
        return;
      }

      try {
        // Convert file to base64 string
        const base64 = await convertToBase64(file);
        setData((prev) => ({ ...prev, imageUrl: base64 as string }));
      } catch (error) {
        const { message } = handleAxiosError(error);
        alert("Failed to read from file" + message);
      }
    }
  };

  // Validate fields for step 1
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

  // Validate fields for step 2
  const validateStep2 = () => {
    const newErrors: ValidationErrors = {};
    if (!data.startTime) newErrors.startTime = "Start time is required";
    if (!data.endTime) newErrors.endTime = "End time is required";
    if (!data.type) newErrors.type = "Type is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Move to next step if validation passes
  const nextStep = () => {
    if (validateStep1()) setStep(2);
  };

  // Move to previous step
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  // Submit the form data to the backend
  const submit = async () => {
    if (!validateStep2()) return;
    setLoading(true);
    setError("");

    // Destructure fields from form data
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
      imageUrl,
    } = data;

    // Prepare payload as JSON
    const payload = {
      title,
      location,
      description,
      date,
      startTime,
      endTime,
      type,
      theme,
      status,
      organizerId,
      imageUrl, // send base64 string here
    };

    console.log("Submitting payload:", payload);
    try {
      // Send event creation request
      const res = await eventsApi.post("/", payload, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      console.log("Created event response data:", res.data);

      // Extract created event from response
      const created = res.data.newEvent;

      console.log(`Event id: ${created._id || created.id}`);

      const eventId = created._id || created.id;

      if (!eventId) {
        throw new Error("Event ID missing in creation response");
      }

      // Create a discussion for the event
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

      // Update imageUrl in form data with the one returned from backend
      setData((prev) => ({
        ...prev,
        imageUrl: created.imageUrl,
      }));

      // Create a group for the event and add the organizer
      await groupApi.post(
        "/",
        { eventId: created._id, userIds: [organizerId] },
        { withCredentials: true }
      );

      // Call onSuccess callback if provided
      onSuccess?.(created._id);
    } catch (err: any) {
      // Handle image size error from backend
      if (err.response?.data?.type === "entity.too.large") {
        alert("Upload failed: Image exceeds backend size limit (100KB).");
      } else {
        // Handle other errors
        const { message } = handleAxiosError(err);
        setError(message);
        alert(message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Return all state and handlers for use in the component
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
