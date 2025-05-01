import React from "react";

export const SearchBar: React.FC<{
  value: string;
  onChange: (newValue: string) => void;
}> = ({ value, onChange }) => (
  <div className="flex items-center border border-gray-300 rounded-2xl px-4 py-2 w-full max-w-md">
    <input
      type="text"
      placeholder="Search an Event"
      className="w-full outline-none text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);
