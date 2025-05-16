import React, { useEffect, useState } from "react";
import { Event } from "@/types/eventTypes";
import { eventsApi } from "@/constants/api";
import { useNavigate } from "react-router-dom";
import { generatePath } from "react-router-dom";
import { RoutePath } from "@/constants/route.constants";

export default function EventManagementPage() {
    const [activeTab, setActiveTab] = useState("overview");
    const [events, setEvents] = useState<Event[]>([]);
    const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [themeFilter, setThemeFilter] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [locationFilter, setLocationFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [users, setUsers] = useState<{ [id: string]: string }>({});
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch events from the API when the component mounts
        eventsApi
            .get<Event[]>("/", { withCredentials: true })
            .then((res) => {
                console.log(res.data);
                setEvents(res.data);
                setFilteredEvents(res.data); // Set the fetched events as the initial filtered events
            })

            .catch((err) => {
                console.error("Error fetching events", err);
            });
    }, []); // Only run on mount, no dependency on `events`

    // Function to filter events based on search and filters
    const filterEvents = () => {
        let filtered = events;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter((event) =>
                event.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by theme
        if (themeFilter) {
            filtered = filtered.filter((event) => event.theme === themeFilter);
        }

        // Filter by type
        if (typeFilter) {
            filtered = filtered.filter((event) => event.type === typeFilter);
        }

        // Filter by location
        if (locationFilter) {
            filtered = filtered.filter(
                (event) => event.location === locationFilter
            );
        }

        // Filter by status
        if (statusFilter) {
            filtered = filtered.filter(
                (event) => event.status === statusFilter
            );
        }

        setFilteredEvents(filtered);
    };

    // Handle changes in search query or filter options
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleFilterChange = (
        e: React.ChangeEvent<HTMLSelectElement>,
        filterType: string
    ) => {
        const value = e.target.value;
        switch (filterType) {
            case "theme":
                setThemeFilter(value);
                break;
            case "type":
                setTypeFilter(value);
                break;
            case "location":
                setLocationFilter(value);
                break;
            case "status":
                setStatusFilter(value);
                break;
            default:
                break;
        }
    };

    useEffect(() => {
        // Reapply filters whenever search query or any filter option changes
        filterEvents();
    }, [searchQuery, themeFilter, typeFilter, locationFilter, statusFilter]);

    return (
        <div className="p-6 min-h-screen bg-gray-50">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Event Management
            </h1>

            {/* Tabs */}
            <div className="flex justify-center mb-8">
                {["overview", "insights"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 border-b-2 transition-all duration-200 ${
                            activeTab === tab
                                ? "border-blue-600 text-blue-600 font-semibold"
                                : "border-transparent text-gray-500 hover:text-blue-600"
                        }`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search for event name"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="border border-gray-300 rounded-md px-4 py-2 w-full lg:w-1/3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <div className="flex flex-wrap gap-3">
                    {/* Theme Filter */}
                    <select
                        value={themeFilter}
                        onChange={(e) => handleFilterChange(e, "theme")}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">Theme</option>
                        {["Party", "Competition", "Anniversary", "Wedding"].map(
                            (theme) => (
                                <option key={theme}>{theme}</option>
                            )
                        )}
                    </select>

                    {/* Type Filter */}
                    <select
                        value={typeFilter}
                        onChange={(e) => handleFilterChange(e, "type")}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">Type</option>
                        {["Public", "Private"].map((type) => (
                            <option key={type}>{type}</option>
                        ))}
                    </select>

                    {/* Location Filter */}
                    <select
                        value={locationFilter}
                        onChange={(e) => handleFilterChange(e, "location")}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">Location</option>
                        {["Ho Chi Minh", "Ha Noi"].map((location) => (
                            <option key={location}>{location}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => handleFilterChange(e, "status")}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">Status</option>
                        {["Coming Soon", "Completed", "Ongoing"].map(
                            (status) => (
                                <option key={status}>{status}</option>
                            )
                        )}
                    </select>
                </div>
            </div>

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
                            filteredEvents.map((event) => (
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
                                        {event.date}
                                    </td>
                                    <td className="px-4 py-3 border-b">
                                        {event.location}
                                    </td>
                                    <td className="px-4 py-3 border-b">
                                        {" "}
                                        {event.organizer_id &&
                                        event.organizer_id.username
                                            ? event.organizer_id.username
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
                                                        { id: event._id }
                                                    )
                                                )
                                            }
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm shadow-sm transition duration-200"
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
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
        </div>
    );
}
