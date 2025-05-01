import React from 'react'; 
import {Event} from  "../../../types/eventTypes"

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
    return (
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {event.image_url && (
          <img src={`http://localhost:5000/uploads/events/${event.image_url}`} alt={event.title} className="w-full h-40 object-cover" />
        )}
        <div className="p-4">
          <h3 className="text-lg font-semibold">{event.title}</h3>
          <p className="text-sm text-gray-600">{event.location}</p>
          <div className="flex justify-between text-xs mt-2">
            <span>{new Date(event.date).toLocaleDateString()}</span>
            <span>{event.status}</span>
          </div>
        </div>
      </div>
    );
  };

