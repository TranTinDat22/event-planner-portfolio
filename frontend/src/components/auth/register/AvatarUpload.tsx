// components/AvatarUpload.tsx
import React from "react";

interface AvatarUploadProps {
    avatar: File | null;
    handleAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AvatarUpload({ avatar, handleAvatarChange }: AvatarUploadProps) {
    return (
        <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 mb-2 overflow-hidden">
                {avatar ? (
                    <img
                        src={URL.createObjectURL(avatar)}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                    />
                ) : (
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
