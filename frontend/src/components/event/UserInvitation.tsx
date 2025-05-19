// UsernameInput.tsx
import React from "react";

// Define the props for the UserInvitation component
interface Props {
    username: string; // The current value of the username input
    loading: boolean; // Indicates if a search or async action is in progress
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Handler for input changes
    message: string; // Message to display (e.g., error or info)
};

// Functional component for inviting a user by username
const UserInvitation = ({ username, loading, onChange, message }: Props) => (
    <div>
        {/* Username input label */}
        <label className="block mb-2 font-semibold text-gray-700">
            Username
        </label>
        {/* Username input field */}
        <input
            type="text"
            value={username}
            onChange={onChange}
            placeholder="Enter username"
            className="w-full px-6 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
        />
        {/* Show loading indicator when searching */}
        {loading && (
            <p className="text-sm text-blue-500 animate-pulse">Searching...</p>
        )}
        {/* Show message if present (e.g., error or info) */}
        {message && (
            <p className="text-sm text-center text-red-600 font-medium">
                {message}
            </p>
        )}
    </div>
);

export default UserInvitation;
