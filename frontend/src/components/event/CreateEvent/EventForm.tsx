import axios from 'axios';
import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import { navigate } from '@/helpers/navigate';
import { useAppSelector } from '@/hooks/useAuth';
import { EventTheme, useEventForm } from '@/hooks/useEventFormData';
import { generatePath } from 'react-router-dom';
import { RoutePath } from '@/constants/route.constants';
export interface EventData {
  title: string;
  location: 'Ho Chi Minh' | 'Ha Noi';
  description: string;
  startTime: string;
  endTime: string;
  date: string;
  theme?: string;
  type: 'Public' | 'Private';
  status?: string;
  imageUrl?: string;
  organizerId: string;
}

const EventForm: React.FC = () => {
  const { user } = useAppSelector((s) => s.auth);

  const today = new Date().toISOString().split('T')[0];
  const nowTime = new Date().toTimeString().slice(0, 5);

  const {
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
  } = useEventForm({
    organizerId: user?._id || '',
    onSuccess: (id: string) =>
      navigate(generatePath(RoutePath.EVENT_VIEW, { id })),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit();
  };

  return (
    <div className="max-h-screen bg-gray-50 flex flex-col">
      {/* Form section */}
      <main className="flex-1 py-8 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-3">
          {/* Sidebar */}
          <div className="bg-cyan-500 p-8 rounded-l-2xl text-white flex flex-col space-y-8">
            <div>
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                  step === 1
                    ? 'border-white bg-white text-cyan-500'
                    : 'border-white'
                } font-bold`}
              >
                1
              </span>
              <p className="mt-2 uppercase tracking-wide">Basic Event Info</p>
            </div>
            <div>
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                  step === 2
                    ? 'border-white bg-white text-cyan-500'
                    : 'border-white'
                } font-bold`}
              >
                2
              </span>
              <p className="mt-2 uppercase tracking-wide">Finish Your Form</p>
            </div>
          </div>

          {/* Form */}
          <div className="col-span-2 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <>
                  <div>
                    <label className="block text-gray-700">Event Name</label>
                    <input
                      type="text"
                      name="title"
                      value={data.title}
                      onChange={handleChange}
                      placeholder="Enter event name"
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                        errors.name
                          ? 'border-red-500'
                          : 'focus:ring-2 focus:ring-blue-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700">
                      Event Location
                    </label>
                    <select
                      name="location"
                      value={data.location}
                      onChange={handleChange}
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                        errors.location
                          ? 'border-red-500'
                          : 'focus:ring-2 focus:ring-blue-400'
                      }`}
                    >
                      <option value="">Select a location</option>
                      <option value="Ho Chi Minh">Ho Chi Minh</option>
                      <option value="Ha Noi">Ha Noi</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700">
                        Pick Your Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={data.date}
                        onChange={handleChange}
                        min={today}
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                          errors.date
                            ? 'border-red-500'
                            : 'focus:ring-2 focus:ring-blue-400'
                        }`}
                      />
                      {errors.date && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.date}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700">Event Theme</label>
                      <select
                        name="theme"
                        value={data.theme}
                        onChange={handleChange}
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                          errors.theme
                            ? 'border-red-500'
                            : 'focus:ring-2 focus:ring-blue-400'
                        }`}
                      >
                        {Object.values(EventTheme).map((themeOption) => (
                          <option key={themeOption} value={themeOption}>
                            {themeOption}
                          </option>
                        ))}
                      </select>
                      {errors.theme && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.theme}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700">Description</label>
                      <input
                        type="text"
                        name="description"
                        value={data.description}
                        onChange={handleChange}
                        placeholder="Enter event theme (e.g., party...)"
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                          errors.theme
                            ? 'border-red-500'
                            : 'focus:ring-2 focus:ring-blue-400'
                        }`}
                      />
                      {errors.description && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-700"
                    >
                      Next →
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700">Start Time</label>
                      <input
                        type="time"
                        name="startTime"
                        value={data.startTime}
                        onChange={handleChange}
                        min={data.date === today ? nowTime : undefined}
                        className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700">End Time</label>
                      <input
                        type="time"
                        name="endTime"
                        value={data.endTime}
                        onChange={handleChange}
                        // disallow end time before the chosen start time
                        min={data.startTime || undefined}
                        className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700">Type</label>
                    <select
                      name="type"
                      value={data.type}
                      onChange={handleChange}
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        errors.type
                          ? 'border-red-500'
                          : 'focus:ring-2 focus:ring-blue-400'
                      }`}
                    >
                      <option>Public</option>
                      <option>Private</option>
                    </select>{' '}
                    {errors.type && (
                      <p className="text-red-500 text-sm mt-1">{errors.type}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700">Status</label>
                    <select
                      name="status"
                      value={data.status}
                      onChange={handleChange}
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        errors.status
                          ? 'border-red-500'
                          : 'focus:ring-2 focus:ring-blue-400'
                      }`}
                    >
                      <option>Coming Soon</option>
                      <option>Ongoing</option>
                    </select>{' '}
                    {errors.status && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.status}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700">
                      Upload Event Images
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-2 border rounded text-gray-700 hover:bg-gray-100"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-blue-400 text-white rounded hover:bg-blue-500"
                    >
                      Submit Form →
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EventForm;