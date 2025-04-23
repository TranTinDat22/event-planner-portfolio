import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/events.model";

// GET all events
export const getAllEvents = async (
  req: Request,
  res: Response
): Promise<void> => {
  const events = await Event.find({}).sort({ createdAt: -1 });
  res.status(200).json(events);
};

// GET a single event by ID
export const getEventById = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  const event = await Event.findById(id);

  if (!event) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  res.status(200).json(event);
};

// GET events by organizer ID
export const getEventsByOrganizerId = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { organizer_id } = req.params;

  const events = await Event.find({ organizer_id });

  if (!events) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  res.status(200).json(events);
};

// GET events by attendee ID
export const getEventsByAttendeesId = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { attendee_id } = req.params;

  const objectId = new mongoose.Types.ObjectId(attendee_id);

  const events = await Event.find({ attendees: objectId });

  if (!events || events.length === 0) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  res.status(200).json(events);
};

// POST a new event
export const createEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  const {
    title,
    start_time,
    end_time,
    is_public,
    location,
    description,
    image_url,
    organizer_id,
    status,
  } = req.body;

  try {
    const newEvent = await Event.create({
      title,
      start_time,
      end_time,
      is_public,
      location,
      description,
      image_url,
      organizer_id,
      status,
    });

    res.status(201).json(newEvent);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Add an attendee to an event
export const addAttendee = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { event_id, user_id } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(event_id)) {
      res.status(404).json({ message: "Event not found" });
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      event_id,
      { $addToSet: { attendees: user_id } }, // Add user_id to the attendees array if it doesn't already exist
      { new: true } // return the updated event
    );

    res.status(200).json(updatedEvent);
  } catch (error) {
    res.status(400).json({ message: "Server Error" });
  }
};

// DELETE an event
export const deleteEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  await Event.findByIdAndDelete(id);
  res.status(200).json({ message: "Successfully deleted your event" });
};

// DELETE an event by organizer ID
export const deleteEventByOrganizerId = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { organizer_id, event_id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(event_id)) {
    res.status(404).json({ message: "Event not found" });
    return;
  }
  if (!mongoose.Types.ObjectId.isValid(organizer_id)) {
    res.status(404).json({ message: "Organizer not found" });
    return;
  }

  try {
    const deletedEvent = await Event.findOneAndDelete({ organizer_id, _id: event_id });
    res.status(200).json(deletedEvent);
  } catch (error) {
    res.status(400).json({ message: "Server Error" });
  }
};

// DELETE an attendee from an event
export const deleteAttendee = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { event_id, user_id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(event_id)) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      event_id,
      { $pull: { attendees: user_id } }, // Pull user_id from attendees array
      { new: true }
    );

    if (!updatedEvent) {
      res.status(404).json({ message: "Event not found" });
      return;
    }

    res.status(200).json(updatedEvent);
  } catch (error) {
    res.status(400).json({ message: "Server Error" });
  }
};

// PATCH (update) an event by ID
export const updateEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ message: "Event not found" });
    return;
  }

  try {
    const event = await Event.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });

    if (!event) {
      res.status(404).json({ message: "Event not found" });
      return;
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ message: "Server Error" });
  }
};
