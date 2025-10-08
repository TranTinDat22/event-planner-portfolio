import { Request, Response } from 'express';
import catchError from '@/utils/catchErrors';
import EventService from '@/services/events.service';
import { OK, CREATED, FORBIDDEN } from '@/constants/http';
import EventModel from '@/models/events.model';
import SettingsService from '@/services/settings.service'; 
import { responseSuccess, sendError } from '@/utils/responseHandler';


/**
 * Controller to get all events.
 */
export const getAllEvents = catchError(async (_req: Request, res: Response) => {
  const events = await EventService.getAllEvents();
  return responseSuccess(res, events);
});

/**
 * Controller to get an event by its ID.
 */
export const getEventById = catchError(async (req: Request, res: Response) => {
  const { id } = req.params;
  const event = await EventService.getEventById(id);
  return responseSuccess(res, event);
});

/**
 * Controller to get events by organizer ID.
 */
export const getEventsByOrganizerId = catchError(async (req: Request, res: Response) => {
  const { organizerId } = req.params;
  const events = await EventService.getEventsByOrganizer(organizerId);
  return responseSuccess(res, events);
});

/**
 * Controller to get events by attendee ID.
 */
export const getEventsByAttendeesId = catchError(async (req: Request, res: Response) => {
  const { attendeeId } = req.params;
  const events = await EventService.getEventsByAttendee(attendeeId);
  return responseSuccess(res, events);
});

/**
 * Controller to create a new event.
 */
export const createEvent = catchError(async (req: Request, res: Response) => {
  const eventData: any = { ...req.body };
  const { organizerId } = req.body;

  const settings = await SettingsService.getSettings();
  const { disabledAccounts, allowPrivateEvents, allowPublicEvents, maxEventsPerUser } = settings;

  if (eventData.type === 'Private' && !allowPrivateEvents) {
    return sendError(res, 'Private events are not allowed.', FORBIDDEN);
  }

  if (eventData.type === 'Public' && !allowPublicEvents) {
    return sendError(res, 'Public events are not allowed.', FORBIDDEN);
  }

  if (disabledAccounts.includes(organizerId)) {
    return sendError(res, 'Your account is disabled. Please contact support.', FORBIDDEN);
  }

  const currentEventsCount = await EventModel.countDocuments({ organizerId });
  if (currentEventsCount >= maxEventsPerUser) {
    return sendError(res, `You have reached the max number of events (${maxEventsPerUser}).`, FORBIDDEN);
  }

  const newEvent = await EventService.createEvent(eventData);
  return responseSuccess(res, newEvent, CREATED);
});

/**
 * Controller to add an attendee to an event.
 */
export const addAttendee = catchError(async (req: Request, res: Response) => {
  const { eventId, userId } = req.params;
  const updatedEvent = await EventService.addAttendee(eventId, userId);
  return responseSuccess(res, updatedEvent);
});

/**
 * Controller to delete an event by its ID.
 */
export const deleteEvent = catchError(async (req: Request, res: Response) => {
  const { id } = req.params;
  await EventService.deleteEvent(id);
  return responseSuccess(res, { message: 'Successfully deleted your event' });
});

/**
 * Controller to delete an event by organizer ID and event ID.
 */
export const deleteEventByOrganizerId = catchError(async (req: Request, res: Response) => {
  const { organizerId, eventId } = req.params;
  const deletedEvent = await EventService.deleteEventByOrganizer(eventId, organizerId);
  return responseSuccess(res, deletedEvent);
});

/**
 * Controller to remove an attendee from an event.
 */
export const deleteAttendee = catchError(async (req: Request, res: Response) => {
  const { eventId, userId } = req.params;
  const updatedEvent = await EventService.removeAttendee(eventId, userId);
  return responseSuccess(res, updatedEvent);
});

/**
 * Controller to update an event by its ID.
 */
export const updateEvent = catchError(async (req: Request, res: Response) => {
  const { id } = req.params;
  const event = await EventService.updateEvent(id, req.body);
  return responseSuccess(res, event);
});
