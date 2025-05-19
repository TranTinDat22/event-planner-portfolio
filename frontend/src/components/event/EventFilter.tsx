interface EventFiltersProps {
    searchQuery: string;
    handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    themeFilter: string;
    typeFilter: string;
    locationFilter: string;
    statusFilter: string;
    handleFilterChange: (
        e: React.ChangeEvent<HTMLSelectElement>,
        filterType: string
    ) => void;
}

const EventFilters: React.FC<EventFiltersProps> = ({
    searchQuery,
    handleSearchChange,
    themeFilter,
    typeFilter,
    locationFilter,
    statusFilter,
    handleFilterChange,
}) => (
    <>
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
                    {[
                        "Party",
                        "Competition",
                        "Anniversary",
                        "Wedding",
                        "Webinar",
                        "Meeting",
                        "Conference",
                        "Other",
                    ].map((theme) => (
                        <option key={theme}>{theme}</option>
                    ))}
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
                    {["Coming Soon", "Completed", "Ongoing"].map((status) => (
                        <option key={status}>{status}</option>
                    ))}
                </select>
            </div>
        </div>
    </>
);

export default EventFilters;
