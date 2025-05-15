import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import EventService from "@/services/events.service";
import { OK, CREATED } from "@/constants/http";

// Get all events
export const getAllEvents = catchError(async (req: Request, res: Response) => {
    const events = await EventService.getAllEvents();
    res.status(OK).json(events);
});

// Get event by ID
export const getEventById = catchError(async (req: Request, res: Response) => {
    const event = await EventService.getEventById(req.params.id);
    res.status(OK).json(event);
});

// Get events by organizer
export const getEventsByOrganizerId = catchError(
    async (req: Request, res: Response) => {
        const events = await EventService.getEventsByOrganizer(
            req.params.organizer_id
        );
        res.status(OK).json(events);
    }
);

// Get events by attendee
export const getEventsByAttendeesId = catchError(
    async (req: Request, res: Response) => {
        const events = await EventService.getEventsByAttendee(
            req.params.attendee_id
        );
        res.status(OK).json(events);
    }
);

// Create new event
export const createEvent = catchError(async (req: Request, res: Response) => {
    const eventData = {
        ...req.body,
        image_url: req.file?.filename || undefined, // Add this line
    };

    const newEvent = await EventService.createEvent(eventData);

    res.status(CREATED).json(newEvent);
});

// Add attendee to event
export const addAttendee = catchError(async (req: Request, res: Response) => {
    const { event_id, user_id } = req.params;
    const updatedEvent = await EventService.addAttendee(event_id, user_id);
    res.status(OK).json(updatedEvent);
});

// Delete event
export const deleteEvent = catchError(async (req: Request, res: Response) => {
    await EventService.deleteEvent(req.params.id);
    res.status(OK).json({ message: "Successfully deleted your event" });
});

// Delete event by organizer
export const deleteEventByOrganizerId = catchError(
    async (req: Request, res: Response) => {
        const { organizer_id, event_id } = req.params;
        const deletedEvent = await EventService.deleteEventByOrganizer(
            event_id,
            organizer_id
        );
        res.status(OK).json(deletedEvent);
    }
);

// Remove attendee from event
export const deleteAttendee = catchError(
    async (req: Request, res: Response) => {
        const { event_id, user_id } = req.params;
        const updatedEvent = await EventService.removeAttendee(
            event_id,
            user_id
        );
        res.status(OK).json(updatedEvent);
    }
);

// Update event
export const updateEvent = catchError(async (req: Request, res: Response) => {
    const event = await EventService.updateEvent(req.params.id, req.body);
    res.status(OK).json(event);
});
