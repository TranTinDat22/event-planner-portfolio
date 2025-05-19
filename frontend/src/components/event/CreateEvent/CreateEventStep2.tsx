// Props interface for Step 2 of the event creation form
interface Step2Props {
    data: any; // Form data object
    errors: any; // Validation errors object
    today: string; // Today's date in YYYY-MM-DD format
    nowTime: string; // Current time in HH:MM format
    prevStep: () => void; // Function to go to previous step
    handleChange: (e: React.ChangeEvent<any>) => void; // Handler for input/select changes
    handleFileChange: (e: React.ChangeEvent<any>) => void; // Handler for file input changes
}

// Step 2 component for event creation form
const EventFormStep2: React.FC<Step2Props> = ({
    data,
    errors,
    today,
    nowTime,
    handleChange,
    handleFileChange,
    prevStep,
}) => {
    return (
        <>
            {/* Time selection fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700">Start Time</label>
                    <input
                        type="time"
                        name="startTime"
                        value={data.startTime}
                        onChange={handleChange}
                        // If the selected date is today, disallow times before now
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
                        // Disallow end time before the chosen start time
                        min={data.startTime || undefined}
                        className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>
            </div>

            {/* Event type selection */}
            <div>
                <label className="block text-gray-700">Type</label>
                <select
                    name="type"
                    value={data.type}
                    onChange={handleChange}
                    className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        errors.type
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-blue-400"
                    }`}
                >
                    <option>Public</option>
                    <option>Private</option>
                </select>{" "}
                {/* Show error if type is invalid */}
                {errors.type && (
                    <p className="text-red-500 text-sm mt-1">{errors.type}</p>
                )}
            </div>

            {/* Event status selection */}
            <div>
                <label className="block text-gray-700">Status</label>
                <select
                    name="status"
                    value={data.status}
                    onChange={handleChange}
                    className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        errors.status
                            ? "border-red-500"
                            : "focus:ring-2 focus:ring-blue-400"
                    }`}
                >
                    <option>Coming Soon</option>
                    <option>Ongoing</option>
                </select>{" "}
                {/* Show error if status is invalid */}
                {errors.status && (
                    <p className="text-red-500 text-sm mt-1">{errors.status}</p>
                )}
            </div>

            {/* File upload for event images */}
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

            {/* Navigation buttons */}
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
    );
};

export default EventFormStep2;
