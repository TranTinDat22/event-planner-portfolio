import mongoose, { Types } from "mongoose";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND, BAD_REQUEST } from "@/constants/http";
import SettingService from "./setting.service"; 
import UserModel from "@/models/users.model";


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
  attendees?: Types.ObjectId[];
}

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
  attendees?: Types.ObjectId[];
}

export default class EventService {
  // Get all events
  static async getAllEvents() {
    return await EventModel.find({}).sort({ createdAt: -1 })
    .populate({
        path: "organizer_id",
        select: "-password",
    });
  } 

  
  // Get event by ID
  static async getEventById(id: string) {
    appAssert(Types.ObjectId.isValid(id), BAD_REQUEST, "Invalid event ID");
    const event = await EventModel.findById(id);
    appAssert(event, NOT_FOUND, "Event not found");
    return event;
  }

  static async getEventsByIds(ids: string[]) {
    // Validate all IDs
    appAssert(
      ids.every((id) => Types.ObjectId.isValid(id)),
      BAD_REQUEST,
      "One or more invalid event IDs"
    );

    const events = await EventModel.find({ _id: { $in: ids } });

    appAssert(
      events.length > 0,
      NOT_FOUND,
      "No events found for the given IDs"
    );

    return events;
  }

  // Get events by organizer ID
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

  // Get events by attendee ID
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

  // Create new event
  static async createEvent(eventData: CreateEventData) {
    appAssert(
      Types.ObjectId.isValid(eventData.organizer_id),
      BAD_REQUEST,
      "Invalid organizer ID"
    );

    // Fetch settings
    const settings = await SettingService.getSettings(); 

    if (settings.disabledAccounts.includes(eventData.organizer_id.toString())) {
    throw new Error("Your account has been disabled by the admin. You cannot create new events.");
    }

    // Enforce maximum events per user
    const userEventCount = await EventModel.countDocuments({
      organizer_id: eventData.organizer_id,
      status: { $ne: "Completed" }, 
    });
    if (userEventCount >= settings.maxEventsPerUser) {
      throw new Error("You have reached the maximum number of active events allowed.");
    }

    // Check if public events are allowed (if event type is Public)
    if (eventData.type === "Public" && !settings.allowPublicEvents) {
      throw new Error("Public events are currently disabled by the admin.");
    }

    return await EventModel.create(eventData);
  }

  // Add attendee to event
  static async addAttendee(eventId: string, userId: string) {
    appAssert(Types.ObjectId.isValid(eventId), NOT_FOUND, "Event not found");
    appAssert(Types.ObjectId.isValid(userId), NOT_FOUND, "User not found");

    const updatedEvent = await EventModel.findByIdAndUpdate(
      eventId,
      { $addToSet: { attendees: userId } },
      { new: true }
    );
    appAssert(updatedEvent, NOT_FOUND, "Event not found");
    return updatedEvent;
  }

  // Delete event
  static async deleteEvent(eventId: string) {
    appAssert(Types.ObjectId.isValid(eventId), NOT_FOUND, "Event not found");
    const deletedEvent = await EventModel.findByIdAndDelete(eventId);
    appAssert(deletedEvent, NOT_FOUND, "Event not found");
    return deletedEvent;
  }

  // Delete event by organizer
  static async deleteEventByOrganizer(eventId: string, organizerId: string) {
    appAssert(Types.ObjectId.isValid(eventId), NOT_FOUND, "Event not found");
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

  // Remove attendee from event
  static async removeAttendee(eventId: string, userId: string) {
    appAssert(Types.ObjectId.isValid(eventId), NOT_FOUND, "Event not found");
    const updatedEvent = await EventModel.findByIdAndUpdate(
      eventId,
      { $pull: { attendees: userId } },
      { new: true }
    );
    appAssert(updatedEvent, NOT_FOUND, "Event not found");
    return updatedEvent;
  }

  // Update event
  static async updateEvent(eventId: string, updateData: UpdateEventData) {
    appAssert(Types.ObjectId.isValid(eventId), NOT_FOUND, "Event not found");
    const event = await EventModel.findOneAndUpdate(
      { _id: eventId },
      updateData,
      {
        new: true,
      }
    );
    appAssert(event, NOT_FOUND, "Event not found");
    return event;
  }

  // Update event status if the event date has passed by at least 24 hours
  static async updateEventStatusBasedOnDate() {
    const now = new Date();

    // Find events that are not already completed
    const events = await EventModel.find({ status: { $ne: "Completed" } });

    // Create an array of promises to update events
    const updatedEvents = await Promise.all(
      events.map(async (event) => {
        const eventDate = new Date(event.date); // Get the event's date

        // Calculate the difference between now and the event's date
        const diffInTime = now.getTime() - eventDate.getTime();
        const diffInHours = diffInTime / (1000 * 3600); // Convert milliseconds to hours

        // If 24 hours or more have passed since the event date, update the status to completed
        if (diffInHours >= 24) {
          event.status = "Completed"; // Set status to completed
          await event.save(); // Persist the change
          return event; // Return the updated event
        }

        if (diffInHours >= 0 && diffInHours < 24) {
          event.status = "Ongoing"; // Set status to ongoing
          await event.save(); // Persist the change
          return event; // Return the updated event
        }

        return null; // Return null for events that are not completed yet
      })
    );

    // Filter out the null values (events that were not updated)
    return updatedEvents.filter(Boolean); // Remove null entries from the array
  }
}
