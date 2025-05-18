import { useState, ChangeEvent } from "react";
import axios from "axios";
import { discussionApi, eventsApi, groupApi } from "../constants/api";
import handleAxiosError from "../errors/axiosErrors";

// Define a Theme enum
export enum EventTheme {
    Party = "Party",
    Competition = "Competition",
    Anniversary = "Anniversary",
    Wedding = "Wedding",
    Webinar = "Webinar",
    Meeting = "Meeting",
    Conference = "Conference",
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
    attendees?: string[];
}

interface ValidationErrors {
    [key: string]: string;
}

interface UseEventFormOptions {
    organizerId: string;
    onSuccess?: (createdId: string) => void;
}

function convertToBase64(file: File): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = () => {
            resolve(fileReader.result);
        };
        fileReader.onerror = (error) => {
            reject(error);
        };
    });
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

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // 5MB limit
            const maxSizeInMB = 5;
            const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

            if (file.size > maxSizeInBytes) {
                alert(`Image too large! Maximum size is ${maxSizeInMB}MB.`);
                return;
            }

            try {
                const base64 = await convertToBase64(file);
                setData((prev) => ({ ...prev, imageUrl: base64 as string }));
            } catch (error) {
                const { message } = handleAxiosError(error);
                alert("Failed to read from file" + message);
            }
        }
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

        // Destructure fields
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
            // Change to application/json
            const res = await eventsApi.post("/", payload, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });
            console.log("Created event response data:", res.data);

            // Adjust according to actual response structure
            const created = res.data.newEvent;

            console.log(`Event id: ${created._id || created.id}`);

            const eventId = created._id || created.id;

            if (!eventId) {
                throw new Error("Event ID missing in creation response");
            }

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

            setData((prev) => ({
                ...prev,
                imageUrl: created.imageUrl,
            }));

            await groupApi.post(
                "/",
                { eventId: created._id, userIds: [organizerId] },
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
