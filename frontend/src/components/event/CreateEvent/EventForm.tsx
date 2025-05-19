import axios from "axios";
import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { navigate } from "@/helpers/navigate";
import { useAppSelector } from "@/hooks/useAuth";
import { useEventForm } from "@/hooks/useEventFormData";
import { EventTheme } from "@/enums/event.enums";
import { generatePath } from "react-router-dom";
import { RoutePath } from "@/constants/route.constants";
import SideBarEventForm from "@/components/event/CreateEvent/SideBarEventForm";
import EventFormStep1 from "@/components/event/CreateEvent/CreateEventStep1";
import EventFormStep2 from "@/components/event/CreateEvent/CreateEventStep2";

const EventForm: React.FC = () => {
    // Get the authenticated user from the Redux store
    const { user } = useAppSelector((s) => s.auth);

    // Get today's date and current time for validation
    const today = new Date().toISOString().split("T")[0];
    const nowTime = new Date().toTimeString().slice(0, 5);

    // Use custom hook to manage form state and logic
    const {
        step, // Current step of the form
        data, // Form data
        errors, // Validation errors
        loading, // Loading state
        error, // Error state
        nextStep, // Function to go to the next step
        prevStep, // Function to go to the previous step
        handleChange, // Function to handle input changes
        handleFileChange, // Function to handle file input changes
        submit, // Function to submit the form
    } = useEventForm({
        organizerId: user?._id || "", // Pass the organizer ID
        onSuccess: (id: string) =>
            navigate(generatePath(RoutePath.EVENT_VIEW, { id })), // Navigate to the event view page on success
    });

    // Handle form submission
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        submit();
    };

    return (
        <div className="max-h-screen bg-gray-50 flex flex-col">
            {/* Form section */}
            <main className="flex-1 py-8 px-6">
                <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-3">
                    <SideBarEventForm step={step} />

                    {/* Main form content */}
                    <div className="col-span-2 p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Step 1: Basic Event Info */}
                            {step === 1 && (
                                <EventFormStep1
                                    data={data}
                                    errors={errors}
                                    today={today}
                                    handleChange={handleChange}
                                    nextStep={nextStep}
                                />
                            )}

                            {/* Step 2: Finish Your Form */}
                            {step === 2 && (
                                <EventFormStep2
                                    data={data}
                                    errors={errors}
                                    today={today}
                                    nowTime={nowTime}
                                    prevStep={prevStep}
                                    handleChange={handleChange}
                                    handleFileChange={handleFileChange}
                                />
                            )}
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default EventForm;
