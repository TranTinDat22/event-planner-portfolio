import React from "react";

interface SearchBarProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

/**
 * SearchBar component for entering search queries.
 * @param searchQuery - Current search input value.
 * @param setSearchQuery - Function to update the search query.
 */
const SearchBar: React.FC<SearchBarProps> = ({
    searchQuery,
    setSearchQuery,
}) => {
    // Handle input value change
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
    };

    return (
        <div className="relative w-full px-4">
            <input
                type="text"
                value={searchQuery}
                onChange={handleInputChange}
                placeholder="What are you looking for?"
                className="w-full py-2 px-5 h-14 rounded-full border border-[#D9D9D9] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 transition-all ease-in-out duration-300"
                aria-label="Search"
            />
            <div className="absolute right-[1.3rem] top-1/2 -translate-y-1/2 transform flex items-center">
                <div className="w-12 h-12 bg-[#00B4D8]/50 rounded-full flex justify-center items-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-gray-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            fill="white"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
