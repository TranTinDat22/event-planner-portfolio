// components/TextInput.tsx
import React from "react";

interface TextInputProps {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
    minLength?: number;
}

export default function TextInput({
    id,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    required = false,
    minLength,
}: TextInputProps) {
    return (
        <div>
            <label htmlFor={id} className="block text-blue-500 mb-1">
                {label}
                {required && " *"}
            </label>
            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                required={required}
                minLength={minLength}
            />
        </div>
    );
}
