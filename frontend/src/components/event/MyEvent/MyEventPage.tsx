import React, { useEffect, useState } from "react";
import { EventCard } from "@/components/event/MyEvent/EventCard";
import { FiltersPanel } from "@/components/event/MyEvent/FilterPanel";
import { SearchBar } from "@/components/event/MyEvent/SearchBar";
import { Event } from "@/types/event.type";
import Banner from "@/components/layout/Banner";
import axios from "axios";
import { useAppSelector } from "@/hooks/useAuth";
import { eventsApi, groupsApi } from "@/constants/api";

const MyEventsPage: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filters, setFilters] = useState<Record<string, string>>({});
    const [error, setError] = useState<string | null>(null);
    const { user } = useAppSelector((state) => state.auth);

    const userId = user?._id;
    useEffect(() => {
        if (!userId) return;
        groupsApi
            .get<Event[]>("/users/${userId}/events-from-groups", {
                withCredentials: true,
            })
            .then((res) => setEvents(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [userId]);

    const handleFilterChange = (
        key: string,
        option: string,
        checked: boolean
    ) => {
        setFilters((prev) => ({ ...prev, [key]: checked ? option : "" }));
    };

    const filteredEvents = events.filter((ev) => {
        if (
            searchTerm &&
            !ev.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
            return false;
        for (const [key, value] of Object.entries(filters)) {
            if (
                value &&
                (ev[key.toLowerCase() as keyof Event] as string) !== value
            ) {
                return false;
            }
        }
        return true;
    });

    if (loading) return <div>Loading events...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <div className="flex flex-col items-center bg-white min-h-screen">
            <Banner title="My Events" />
            <div className="flex w-full max-w-7xl mt-8 px-4 gap-6">
                <FiltersPanel filters={filters} onChange={handleFilterChange} />
                <div className="flex-1">
                    <SearchBar value={searchTerm} onChange={setSearchTerm} />
                    <div className="mt-6 flex flex-wrap gap-6 justify-start">
                        {filteredEvents.map((event) => (
                            <EventCard key={event._id} event={event} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyEventsPage;
