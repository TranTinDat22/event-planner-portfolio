import axios from "axios";
import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import navigate hook
import { useAppSelector } from "../../../hooks/useAuth";

export interface EventData {
  title: string;
  location: string;
  description: string;
  startTime: string;
  endTime: string;
  date: string;
  theme?: string;
  type: "Public" | "Private";
  status?: string;
  image_url?: string;
  imageFile?: File;
  attendees?: string[];
  organizerId: string;
}

const EventForm: React.FC = () => {
  //localStorage.clear();

  const { user } = useAppSelector((state) => state.auth);

  const navigate = useNavigate();
  //localStorage.setItem("userId", "661e1c879b8e5a00123abcd4");

  const [currentUser, setCurrentUser] = useState({});

  // state for step 1 and 2 in the event form process
  const [step, setStep] = useState<number>(1);

  // state of the event form
  const [data, setData] = useState<EventData>({
    title: "",
    location: "",
    description: "",
    date: ",",
    startTime: "",
    endTime: "",
    theme: "",
    type: "Public",
    status: "Coming Soon",
    image_url: "",
    imageFile: undefined,
    attendees: [],
    organizerId: "",
  });

  // state for error handling
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // listen to each field in the form
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // handle error with invalid field
  const handleErrorStep1 = () => {
    const newError: { [key: string]: string } = {};

    if (!data.title.trim()) newError.title = "name of event is required";
    if (!data.location.trim()) newError.location = "location is required";
    if (!data.date.trim()) newError.date = "date is required";
    if (!data.description.trim())
      newError.description = "description for the event is required";

    setErrors(newError);
    return Object.keys(newError).length === 0;
  };

  const handleErrorStep2 = () => {
    const newError: { [key: string]: string } = {};

    if (!data.startTime) newError.startTime = "start time is required";
    if (!data.endTime) newError.endTime = "end time is required";
    if (!data.type) newError.type = "type is required";

    setErrors(newError);
    return Object.keys(newError).length === 0;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setData((prev) => ({ ...prev, imageFile: file }));
    }
  };

  const nextStep = () => {
    const isValid = handleErrorStep1();
    if (isValid) {
      setStep(2);
    }
  };
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const organizerId = user?._id;
    if (!organizerId) {
      alert("User not logged in");
      return;
    }

    // Validate your step 2 fields
    if (!handleErrorStep2()) return;

    // Build FormData
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("location", data.location);
    formData.append("description", data.description);
    formData.append("start_time", data.startTime);
    formData.append("end_time", data.endTime);
    formData.append("type", data.type);
    formData.append("theme", data.theme ?? "");
    formData.append("status", data.status ?? "");
    formData.append("organizer_id", organizerId);
    formData.append("date", data.date);

    // Append the actual File object
    if (data.imageFile) {
      formData.append("events", data.imageFile);
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/events/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        } // <-- this is required }
      );

      // The server responds with the created event, including a string image_url
      const createdEvent = res.data;

      // Update your form/data state to contain the returned URL
      setData((prev) => ({
        ...prev,
        image_url: createdEvent.image_url,
        // clear out the File now that it’s uploaded
        imageFile: undefined,
      }));

      alert("Successfully created the event!");
      navigate(`/EventForm/EventView/${createdEvent._id}`);
      // Log the full response and the image_url specifically
      console.log("Server response:", createdEvent);
      console.log("Image URL:", createdEvent.image_url);
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert("Error: " + (err.response?.data?.message ?? err.message));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Form section */}
      <main className="flex-1 py-8 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-3">
          {/* Sidebar */}
          <div className="bg-teal-400 p-8 rounded-l-2xl text-white flex flex-col space-y-8">
            <div>
              <span
                className={`inline-block w-8 h-8 rounded-full border-2 ${
                  step === 1
                    ? "border-white bg-white text-teal-400"
                    : "border-white"
                } text-center leading-8 font-bold`}
              >
                1
              </span>
              <p className="mt-2 uppercase tracking-wide">Basic Event Info</p>
            </div>
            <div>
              <span
                className={`inline-block w-8 h-8 rounded-full border-2 ${
                  step === 2
                    ? "border-white bg-white text-teal-400"
                    : "border-white"
                } text-center leading-8 font-bold`}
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
                          ? "border-red-500"
                          : "focus:ring-2 focus:ring-teal-400"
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
                    <input
                      type="text"
                      name="location"
                      value={data.location}
                      onChange={handleChange}
                      placeholder="Enter event location"
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                        errors.location
                          ? "border-red-500"
                          : "focus:ring-2 focus:ring-teal-400"
                      }`}
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.location}
                      </p>
                    )}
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
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                          errors.date
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-teal-400"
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
                      <input
                        type="text"
                        name="theme"
                        value={data.theme}
                        onChange={handleChange}
                        placeholder="Enter event theme (e.g., party...)"
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                          errors.theme
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-teal-400"
                        }`}
                      />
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
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-teal-400"
                        }`}
                      />
                      {errors.theme && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.theme}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-2 bg-teal-400 text-white rounded hover:bg-teal-500"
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
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                          errors.startTime
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-teal-400"
                        }`}
                      />
                      {errors.startTime && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.startTime}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700">End Time</label>
                      <input
                        type="time"
                        name="endTime"
                        value={data.endTime}
                        onChange={handleChange}
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                          errors.endTime
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-teal-400"
                        }`}
                      />
                      {errors.endTime && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.endTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700">Type</label>
                    <select
                      name="type"
                      value={data.type}
                      onChange={handleChange}
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                        errors.type
                          ? "border-red-500"
                          : "focus:ring-2 focus:ring-teal-400"
                      }`}
                    >
                      <option>Public</option>
                      <option>Private</option>
                    </select>{" "}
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
                      className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                        errors.status
                          ? "border-red-500"
                          : "focus:ring-2 focus:ring-teal-400"
                      }`}
                    >
                      <option>Coming Soon</option>
                      <option>Ongoing</option>
                      <option>Completed</option>
                    </select>{" "}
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
                      className="px-6 py-2 bg-teal-400 text-white rounded hover:bg-teal-500"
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

      {/* Footer */}
      <footer className="bg-teal-300 py-6 mt-auto">
        <div className="max-w-7xl mx-auto text-gray-800 grid grid-cols-2 md:grid-cols-6 gap-4 px-6">
          <div className="col-span-2">
            <h3 className="font-bold text-xl text-white">PlanBro?</h3>
            <p className="text-white text-sm">
              Event Planning & Management System
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Main</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Manage Events</a>
              </li>
              <li>
                <a href="#">Invitations</a>
              </li>
              <li>
                <a href="#">Discussion Board</a>
              </li>
              <li>
                <a href="#">Notifications</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Pages</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Utilities</h4>
            <ul className="space-y-1 text-white text-sm">
              <li>
                <a href="#">Style Guide</a>
              </li>
              <li>
                <a href="#">Instructions</a>
              </li>
              <li>
                <a href="#">Licenses</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-4 text-center text-white text-xs">
          © 2024 Cleaners, All Rights Reserved. Powered By Webflow Built By Rick
          Mummery
        </div>
      </footer>
    </div>
  );
};

export default EventForm;
