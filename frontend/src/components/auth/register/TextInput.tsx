// Define the props for the TextInput component
interface TextInputProps {
    id: string; // Unique identifier for the input field
    label: string; // Label text for the input
    type: string; // Input type (e.g., "text", "password")
    value: string; // Current value of the input
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Change handler
    error?: string; // Optional error message
}

// Functional component for a styled text input with label and error display
const TextInput: React.FC<TextInputProps> = ({ id, label, type, value, onChange, error }) => (
    <div>
        {/* Input label */}
        <label htmlFor={id} className="block text-blue-500 mb-1">
            {label} *
        </label>
        {/* Input field */}
        <input
            id={id}
            type={type}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={label}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
            // Set minimum length to 8 if the id contains "password"
            minLength={id.includes("password") ? 8 : undefined}
        />
        {/* Error message display */}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

export default TextInput;