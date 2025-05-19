import { navigate } from "@/helpers/navigate";
import { generatePath } from "react-router-dom";
import { Event } from "@/types/eventTypes";
import { RoutePath } from "@/constants/route.constants";

interface EventTableProps {
    filteredEvents: Event[];
}

const EventTable: React.FC<EventTableProps> = ({ filteredEvents }) => {
    return (
        <>
            {/* Table */}
            <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full text-sm text-left border border-gray-200">
                    <thead className="bg-gray-100 text-gray-700 font-medium">
                        <tr>
                            {[
                                "Event Name",
                                "Theme",
                                "Type",
                                "Start Time",
                                "Location",
                                "Organizer",
                                "Status",
                                "Action",
                            ].map((header) => (
                                <th key={header} className="px-4 py-3 border-b">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEvents.length > 0 ? (
                            filteredEvents.map((event) => {
                                const formattedDate = event.date
                                    ? new Date(event.date).toLocaleDateString()
                                    : "N/A";

                                return (
                                    <tr
                                        key={event._id}
                                        className="hover:bg-gray-50 transition"
                                    >
                                        <td className="px-4 py-3 border-b">
                                            {event.title}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            {event.theme}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            {event.type}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            {formattedDate}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            {event.location}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            {event.organizerId &&
                                            event.organizerId.username
                                                ? event.organizerId.username
                                                : "N/A"}
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            <span
                                                className={`inline-block px-2 py-1 text-xs font-medium ${
                                                    event.status === "Active"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                } rounded-full`}
                                            >
                                                {event.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 border-b">
                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        generatePath(
                                                            RoutePath.EVENT_DETAILS,
                                                            {
                                                                id: event._id,
                                                            }
                                                        )
                                                    )
                                                }
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm shadow-sm transition duration-200"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td
                                    colSpan={8}
                                    className="px-4 py-3 text-center text-gray-500"
                                >
                                    No events found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default EventTable;