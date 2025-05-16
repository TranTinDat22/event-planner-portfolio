import mongoose, { Types } from "mongoose";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND, BAD_REQUEST } from "@/constants/http";
import { EventStatus } from "@/enums/event.enums";

/**
 * Interface for creating a new event.
 */
interface CreateEventData {
    title: string;
    start_time: Date;
    end_time: Date;
    type: string;
    theme: string;
    location: string;
    description: string;
    image_url?: string;
    organizer_id: Types.ObjectId;
    date: Date;
    status?: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Interface for updating an event.
 */
interface UpdateEventData {
    title?: string;
    start_time?: Date;
    end_time?: Date;
    type?: boolean;
    theme?: string;
    location?: string;
    description?: string;
    date: Date;
    image_url?: string;
    status?: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Service class for managing events.
 */
export default class EventService {
    /**
     * Get all events, sorted by creation date (descending).
     */
    static async getAllEvents() {
        return await EventModel.find({}).sort({ createdAt: -1 });
    }

    /**
     * Get an event by its ID.
     * @param id Event ID
     */
    static async getEventById(id: string) {
        appAssert(Types.ObjectId.isValid(id), BAD_REQUEST, "Invalid event ID");
        const event = await EventModel.findById(id);
        appAssert(event, NOT_FOUND, "Event not found");
        return event;
    }

    /**
     * Get all events for a specific organizer.
     * @param organizerId Organizer's user ID
     */
    static async getEventsByOrganizer(organizerId: string) {
        appAssert(
            Types.ObjectId.isValid(organizerId),
            BAD_REQUEST,
            "Invalid organizer ID"
        );
        const events = await EventModel.find({ organizer_id: organizerId });
        appAssert(
            events.length > 0,
            NOT_FOUND,
            "No events found for this organizer"
        );
        return events;
    }

    /**
     * Get all events for a specific attendee.
     * @param attendeeId Attendee's user ID
     */
    static async getEventsByAttendee(attendeeId: string) {
        appAssert(
            Types.ObjectId.isValid(attendeeId),
            BAD_REQUEST,
            "Invalid attendee ID"
        );
        const events = await EventModel.find({
            attendees: new Types.ObjectId(attendeeId),
        });
        appAssert(
            events.length > 0,
            NOT_FOUND,
            "No events found for this attendee"
        );
        return events;
    }

    /**
     * Create a new event.
     * @param eventData Event data
     */
    static async createEvent(eventData: CreateEventData) {
        const existingEvent = await EventModel.findOne({
            title: eventData.title,
        })
        appAssert(!existingEvent, BAD_REQUEST, "Event already exists! Please change the event name.");

        eventData.organizer_id = new Types.ObjectId(eventData.organizer_id);
        appAssert(
            Types.ObjectId.isValid(eventData.organizer_id),
            BAD_REQUEST,
            "Invalid organizer ID"
        );
        return await EventModel.create(eventData);
    }

    /**
     * Add an attendee to an event.
     * @param eventId Event ID
     * @param userId User ID of the attendee
     */
    static async addAttendee(eventId: string, userId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        appAssert(Types.ObjectId.isValid(userId), NOT_FOUND, "User not found");

        const updatedEvent = await EventModel.findByIdAndUpdate(
            eventId,
            { $addToSet: { attendees: userId } },
            { new: true }
        );
        appAssert(updatedEvent, NOT_FOUND, "Event not found");
        return updatedEvent;
    }

    /**
     * Delete an event by its ID.
     * @param eventId Event ID
     */
    static async deleteEvent(eventId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        const deletedEvent = await EventModel.findByIdAndDelete(eventId);
        appAssert(deletedEvent, NOT_FOUND, "Event not found");
        return deletedEvent;
    }

    /**
     * Delete an event by its ID and organizer ID.
     * @param eventId Event ID
     * @param organizerId Organizer's user ID
     */
    static async deleteEventByOrganizer(eventId: string, organizerId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        appAssert(
            Types.ObjectId.isValid(organizerId),
            NOT_FOUND,
            "Organizer not found"
        );

        const deletedEvent = await EventModel.findOneAndDelete({
            _id: eventId,
            organizer_id: organizerId,
        });
        appAssert(
            deletedEvent,
            NOT_FOUND,
            "Event not found or not owned by this organizer"
        );
        return deletedEvent;
    }

    /**
     * Remove an attendee from an event.
     * @param eventId Event ID
     * @param userId User ID of the attendee
     */
    static async removeAttendee(eventId: string, userId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        const updatedEvent = await EventModel.findByIdAndUpdate(
            eventId,
            { $pull: { attendees: userId } },
            { new: true }
        );
        appAssert(updatedEvent, NOT_FOUND, "Event not found");
        return updatedEvent;
    }

    /**
     * Update an event by its ID.
     * @param eventId Event ID
     * @param updateData Data to update
     */
    static async updateEvent(eventId: string, updateData: UpdateEventData) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        const event = await EventModel.findOneAndUpdate(
            { _id: eventId },
            updateData,
            { new: true }
        );
        appAssert(event, NOT_FOUND, "Event not found");
        return event;
    }

    /**
     * Update event status based on the event date.
     * - If 24 hours or more have passed since the event date, set status to "Completed".
     * - If the event is ongoing (within 24 hours), set status to "Ongoing".
     * Returns the list of updated events.
     */
    static async updateEventStatusBasedOnDate() {
        const now = new Date();

        // Find events that are not already completed
        const events = await EventModel.find({
            status: { $ne: EventStatus.COMPLETED },
        });

        // Update status for each event as needed
        const updatedEvents = await Promise.all(
            events.map(async (event) => {
                const eventDate = new Date(event.date);
                const diffInTime = now.getTime() - eventDate.getTime();
                const diffInHours = diffInTime / (1000 * 3600);

                if (diffInHours >= 24) {
                    event.status = EventStatus.COMPLETED;
                    await event.save();
                    return event;
                }

                if (diffInHours >= 0 && diffInHours < 24) {
                    event.status = EventStatus.ONGOING;
                    await event.save();
                    return event;
                }

                return null;
            })
        );

        // Return only the events that were updated
        return updatedEvents.filter(Boolean);
    }
}
