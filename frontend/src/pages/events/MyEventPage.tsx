import React, { useEffect, useState } from "react";
import { EventCard } from "@/components/event/EventCard/EventCard";
import { FiltersPanel } from "@/components/event/FilterPanel";
import Banner from "@/components/layout/Banner";
import { useAppSelector } from "@/hooks/useAuth";
import { groupApi } from "@/constants/api";
import { EventType } from "@/types/eventTypes";
import SearchBar from "@/components/common/SearchBar";

const MyEventsPage: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);
    const userId = user?._id;

    const [events, setEvents] = useState<EventType[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(6);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [filters, setFilters] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!userId) return;

        setLoading(true);
        groupApi
            .get(`/users/${userId}/events-from-groups`, {
                params: { page, limit },
                withCredentials: true,
            })
            .then((res) => {
                setEvents(res.data.events);
                setTotalPages(res.data.totalPages);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [userId, page]);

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
                (ev[key.toLowerCase() as keyof EventType] as string) !== value
            ) {
                return false;
            }
        }

        return true;
    });

    return (
        <div className="flex flex-col items-center bg-white min-h-screen">
            <Banner title="My Events" />

            <div className="flex w-full max-w-7xl mt-8 px-4 gap-6">
                <div className="w-fit">
                    <FiltersPanel
                        filters={filters}
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="flex-1">
                    <SearchBar
                        searchQuery={searchTerm}
                        setSearchQuery={setSearchTerm}
                    />

                    {loading ? (
                        <p className="mt-6 text-gray-500">Loading events...</p>
                    ) : error ? (
                        <p className="mt-6 text-red-500">Error: {error}</p>
                    ) : (
                        <>
                            <div className="mt-6 flex flex-wrap gap-6 justify-start">
                                {filteredEvents.map((event) => (
                                    <EventCard key={event._id} event={event} />
                                ))}
                            </div>

                            <div className="flex justify-center items-center gap-4 mt-12 mb-12">
                                <button
                                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 cursor-pointer" 
                                    onClick={() =>
                                        setPage((prev) => Math.max(prev - 1, 1))
                                    }
                                    disabled={page === 1}
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {page} of {totalPages}
                                </span>

                                <button
                                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300 cursor-pointer"
                                    onClick={() =>
                                        setPage((prev) =>
                                            Math.min(prev + 1, totalPages)
                                        )
                                    }
                                    disabled={page === totalPages}
                                >
                                    Next
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyEventsPage;
