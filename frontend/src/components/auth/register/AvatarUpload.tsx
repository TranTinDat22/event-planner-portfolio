// components/AvatarUpload.tsx
import React from "react";

// Props interface for AvatarUpload component
interface AvatarUploadProps {
    avatar: string | null; // URL or base64 string for the avatar image, or null if not set
    handleAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Handler for file input change
}

// AvatarUpload component allows users to upload and preview an avatar image
export default function AvatarUpload({
    avatar,
    handleAvatarChange,
}: AvatarUploadProps) {
    return (
        <div className="flex flex-col items-center mb-6">
            {/* Avatar preview area */}
            <div className="w-24 h-24 rounded-full bg-gray-200 mb-2 overflow-hidden">
                {avatar ? (
                    // Show the uploaded avatar image if available
                    <img
                        src={avatar}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    // Show a default user icon if no avatar is uploaded
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-12 w-12"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                        </svg>
                    </div>
                )}
            </div>
            {/* File input for uploading avatar */}
            <label className="cursor-pointer mt-4">
                <span className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                    Upload Avatar
                </span>
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                />
            </label>
        </div>
    );
}
