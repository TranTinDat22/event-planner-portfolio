import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import EventService from "@/services/events.service";
import { OK, CREATED } from "@/constants/http";

/**
 * Controller to get all events.
 */
export const getAllEvents = catchError(async (req: Request, res: Response) => {
    const events = await EventService.getAllEvents();
    res.status(OK).json(events);
});

/**
 * Controller to get an event by its ID.
 */
export const getEventById = catchError(async (req: Request, res: Response) => {
    const { id } = req.params;
    const event = await EventService.getEventById(id);
    res.status(OK).json(event);
});

/**
 * Controller to get events by organizer ID.
 */
export const getEventsByOrganizerId = catchError(
    async (req: Request, res: Response) => {
        const { organizer_id } = req.params;
        const events = await EventService.getEventsByOrganizer(organizer_id);
        res.status(OK).json(events);
    }
);

/**
 * Controller to get events by attendee ID.
 */
export const getEventsByAttendeesId = catchError(
    async (req: Request, res: Response) => {
        const { attendee_id } = req.params;
        const events = await EventService.getEventsByAttendee(attendee_id);
        res.status(OK).json(events);
    }
);

/**
 * Controller to create a new event.
 */
export const createEvent = catchError(async (req: Request, res: Response) => {
    const eventData = {
        ...req.body,
        image_url: req.file?.filename || undefined,
    };
    const newEvent = await EventService.createEvent(eventData);
    res.status(CREATED).json(newEvent);
});

/**
 * Controller to add an attendee to an event.
 */
export const addAttendee = catchError(async (req: Request, res: Response) => {
    const { event_id, user_id } = req.params;
    const updatedEvent = await EventService.addAttendee(event_id, user_id);
    res.status(OK).json(updatedEvent);
});

/**
 * Controller to delete an event by its ID.
 */
export const deleteEvent = catchError(async (req: Request, res: Response) => {
    const { id } = req.params;
    await EventService.deleteEvent(id);
    res.status(OK).json({ message: "Successfully deleted your event" });
});

/**
 * Controller to delete an event by organizer ID and event ID.
 */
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

/**
 * Controller to remove an attendee from an event.
 */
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

/**
 * Controller to update an event by its ID.
 */
export const updateEvent = catchError(async (req: Request, res: Response) => {
    const { id } = req.params;
    const event = await EventService.updateEvent(id, req.body);
    res.status(OK).json(event);
});
