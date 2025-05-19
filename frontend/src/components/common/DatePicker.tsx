import React from "react";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { Calendar } from "react-date-range";
import { EventCalendarCard } from "@/components/event/EventCalendarCard";
import { EventType } from "@/types/eventTypes";

type DatePickerProps = {
    selectedDate: Date;
    onDateChange: (date: Date) => void;
    calendarEvents: EventType[];
};

const DatePicker: React.FC<DatePickerProps> = ({
    selectedDate,
    onDateChange,
    calendarEvents,
}) => {
    const formatDate = (date: Date) => {
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 w-full">
            {/* Mobile: Input and label grouped and centered */}
            <div className="block lg:hidden w-full">
                <div className="flex flex-col items-center">
                    {/* Shared container with fixed width (w-3/4) */}
                    <div className="w-3/4">
                        {/* Label */}
                        <label className="text-gray-700 mb-1 block text-left">
                            Pick Your Date
                        </label>

                        {/* Input */}
                        <input
                            type="date"
                            value={selectedDate.toISOString().split("T")[0]}
                            onChange={(e) =>
                                onDateChange(new Date(e.target.value))
                            }
                            className="w-full rounded-md px-3 py-2 outline-1 outline-cyan-500"
                        />

                        {/* h3 + blue line */}
                        <div className="mt-5 flex items-center text-left w-full">
                            <h3 className="text-lg font-semibold whitespace-nowrap">
                                {formatDate(selectedDate)}
                            </h3>
                            <span className="ml-2 flex-grow h-[1.64px] bg-sky-400"></span>
                        </div>

                        {/* Event cards */}
                        <div className="flex flex-col gap-4 mt-4 w-full">
                            {calendarEvents.length > 0 ? (
                                calendarEvents.map((event) => (
                                    <EventCalendarCard
                                        key={event._id}
                                        event={event}
                                    />
                                ))
                            ) : (
                                <p className="text-gray-500 mt-2">
                                    No events found on this day.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop: Calendar on the left */}
            <div className="hidden lg:block ml-10">
                <Calendar
                    color="#00B4D8"
                    date={selectedDate}
                    onChange={onDateChange}
                />
            </div>

            {/* Desktop: Date label on the right */}
            <div className="hidden lg:flex flex-col w-full px-10">
                <div className="flex items-center w-full">
                    <h3 className="text-lg font-semibold whitespace-nowrap">
                        {formatDate(selectedDate)}
                    </h3>
                    <span className="ml-2 flex-grow h-[1.64px] bg-sky-400"></span>
                </div>

                <div className="flex flex-col gap-4 w-full mt-4">
                    {calendarEvents.length > 0 ? (
                        calendarEvents.map((event) => (
                            <EventCalendarCard key={event._id} event={event} />
                        ))
                    ) : (
                        <p className="text-gray-500 mt-2">
                            No events found on this day.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DatePicker;
