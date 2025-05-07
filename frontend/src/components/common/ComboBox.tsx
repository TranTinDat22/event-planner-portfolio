import * as React from "react";

interface ComboBoxProps {
    selectedValue: string | number;
    setSelectedValue: (value: string | number) => void;
    options: { value: string | number; label: string }[];
}

export default function ComboBox({
    selectedValue,
    setSelectedValue,
    options,
}: ComboBoxProps) {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        const selectedOption = options.find(
            (option) => option.value.toString() === value
        );
        if (selectedOption) {
            setSelectedValue(selectedOption.value);
        } else {
            setSelectedValue("");
        }
    };

    return (
        <div className="w-full sm:max-w-xs md:max-w-sm lg:max-w-md">
            <select
                id="select"
                value={selectedValue.toString()}
                onChange={handleChange}
                className="w-full p-3 border border-[#B7DBD8] rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-[#1EA398] focus:ring-opacity-50 transition-all ease-in-out duration-300"
            >
                <option value="" className="text-gray-400">
                    Combo box options
                </option>
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value.toString()}
                        className="p-2 text-gray-700 hover:bg-[#B7DBD8] focus:bg-[#1EA398] focus:text-white"
                    >
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}