// UsernameInput.tsx
import React from "react";

interface Props {
    username: string;
    loading: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    message: string;
};

const UserInvitation = ({ username, loading, onChange, message }: Props) => (
    <div>
        <label className="block mb-2 font-semibold text-gray-700">
            Username
        </label>
        <input
            type="text"
            value={username}
            onChange={onChange}
            placeholder="Enter username"
            className="w-full px-6 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
        />
        {loading && (
            <p className="text-sm text-blue-500 animate-pulse">Searching...</p>
        )}
        {message && (
            <p className="text-sm text-center text-red-600 font-medium">
                {message}
            </p>
        )}
    </div>
);

export default UserInvitation;
