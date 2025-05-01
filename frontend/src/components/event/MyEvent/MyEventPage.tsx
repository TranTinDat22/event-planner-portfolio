import React, { useEffect, useState } from "react";
import { EventCard } from "../MyEvent/EventCard";
import { FiltersPanel } from "../MyEvent/FilterPanel";
import { SearchBar } from "../MyEvent/SearchBar"; 
import {Event} from "../../../types/eventTypes"
import axios from "axios";  
import { useAppSelector } from '../../../hooks/useAuth';

const MyEventsPage: React.FC = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState<boolean>(true); 
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState<Record<string, string>>({});
    const [error, setError] = useState<string | null>(null);
     const { user } = useAppSelector((state) => state.auth);
    

    //localStorage.setItem("userId", "661e1c879b8e5a00123abcd4");

    //const userId = localStorage.getItem('userId');
    
    const userId = user?._id

    useEffect(() => {
      if (!userId) return;
      axios.get<Event[]>(`http://localhost:5000/api/events/organizer/${userId}`, {withCredentials: true})
        .then(res => setEvents(res.data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }, [userId]); 

    const handleFilterChange = (key: string, option: string, checked: boolean) => {
      setFilters(prev => ({ ...prev, [key]: checked ? option : '' }));
    };
  
    const filteredEvents = events.filter(ev => {
      if (searchTerm && !ev.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      for (const [key, value] of Object.entries(filters)) {
        if (value && (ev[key.toLowerCase() as keyof Event] as string) !== value) {
          return false;
        }
      }
      return true;
    });
  
    if (loading) return <div>Loading events...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;
  
    return (
      <div className="flex flex-col items-center bg-white min-h-screen">
        <h1 className="text-3xl font-semibold mt-6">My Events</h1>
        <div className="flex w-full max-w-7xl mt-8 px-4 gap-6">
          <FiltersPanel filters={filters} onChange={handleFilterChange} />
          <div className="flex-1">
            <SearchBar value={searchTerm} onChange={setSearchTerm}/>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              {filteredEvents.map(event => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default MyEventsPage;