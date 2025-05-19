import { EventTheme } from "@/enums/event.enums";

// Define the props for the step 1 form component
interface Step1Props {
    data: any; // Form data object
    errors: any; // Validation errors object
    today: string; // Today's date in YYYY-MM-DD format
    handleChange: (e: React.ChangeEvent<any>) => void; // Input change handler
    nextStep: () => void; // Function to go to the next step
}

// Step 1 of the event creation form
const EventFormStep1: React.FC<Step1Props> = ({
    data,
    errors,
    today,
    handleChange,
    nextStep,
}) => {
    return (
        <>
            {/* Event Name Input */}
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
                            : "focus:ring-2 focus:ring-blue-400"
                    }`}
                />
                {/* Display error if event name is invalid */}
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
            </div>

            {/* Event Location Dropdown */}
            <div>
                <label className="block text-gray-700">Event Location</label>
                <select
                    name="location"
                    value={data.location}
                    onChange={handleChange}
                    className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                        errors.location
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-blue-400"
                    }`}
                >
                    <option value="">Select a location</option>
                    <option value="Ho Chi Minh">Ho Chi Minh</option>
                    <option value="Ha Noi">Ha Noi</option>
                </select>
            </div>

            {/* Date, Theme, and Description Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Event Date Picker */}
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
                                ? "border-red-500"
                                : "focus:ring-2 focus:ring-blue-400"
                        }`}
                    />
                    {/* Display error if date is invalid */}
                    {errors.date && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.date}
                        </p>
                    )}
                </div>
                {/* Event Theme Dropdown */}
                <div>
                    <label className="block text-gray-700">Event Theme</label>
                    <select
                        name="theme"
                        value={data.theme}
                        onChange={handleChange}
                        className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none ${
                            errors.theme
                                ? "border-red-500"
                                : "focus:ring-2 focus:ring-blue-400"
                        }`}
                    >
                        {/* Render all available event themes */}
                        {Object.values(EventTheme).map((themeOption) => (
                            <option key={themeOption} value={themeOption}>
                                {themeOption}
                            </option>
                        ))}
                    </select>
                    {/* Display error if theme is invalid */}
                    {errors.theme && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.theme}
                        </p>
                    )}
                </div>
                {/* Event Description Input */}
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
                                : "focus:ring-2 focus:ring-blue-400"
                        }`}
                    />
                    {/* Display error if description is invalid */}
                    {errors.description && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.description}
                        </p>
                    )}
                </div>
            </div>

            {/* Next Step Button */}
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
    );
};

export default EventFormStep1;
