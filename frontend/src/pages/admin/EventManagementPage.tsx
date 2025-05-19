import React, { useEffect, useState } from "react";
import { Event } from "@/types/eventTypes";
import { eventsApi } from "@/constants/api";
import EventFilters from "@/components/event/EventFilter";
import EventTable from "@/components/event/EventTable";

export default function EventManagementPage() {
    const [activeTab, setActiveTab] = useState("overview");
    const [events, setEvents] = useState<Event[]>([]);
    const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [themeFilter, setThemeFilter] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [locationFilter, setLocationFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    useEffect(() => {
        // Fetch events from the API when the component mounts
        eventsApi
            .get<Event[]>("/", { withCredentials: true })
            .then((res) => {
                setEvents(res.data);
                setFilteredEvents(res.data); // Set the fetched events as the initial filtered events
            })

            .catch((err) => {
                console.error("Failed to fetch events:", err);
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
                {["overview"].map((tab) => (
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

            <EventFilters
                searchQuery={searchQuery}
                handleSearchChange={handleSearchChange}
                themeFilter={themeFilter}
                typeFilter={typeFilter}
                locationFilter={locationFilter}
                statusFilter={statusFilter}
                handleFilterChange={handleFilterChange}
            />

            <EventTable filteredEvents={filteredEvents} />
        </div>
    );
}
