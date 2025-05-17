import { Request, Response } from 'express';
import catchError from '@/utils/catchErrors';
import EventService from '@/services/events.service';
import { OK, CREATED } from '@/constants/http';
import EventModel from '@/models/events.model';
import SettingsService from '@/services/settings.service';
import sharp from 'sharp';

/**
 * Controller to get all events.
 */
export const getAllEvents = catchError(async (req: Request, res: Response) => {
  const events = await EventService.getAllEvents();
  res.status(OK).json(events);
});

/**
 * Controller to get an event's image by it's id.
 */
export const getEventImage = catchError(async (req: Request, res: Response) => {
  const event = await EventModel.findById(req.params.id);

  if (!event || !event.imageUrl || !event.imageUrl.data) {
    return;
  }

  res.set('Content-Type', event?.imageUrl?.contentType.toString());
  res.send(event?.imageUrl?.data);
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
    const { organizerId } = req.params;
    const events = await EventService.getEventsByOrganizer(organizerId);
    res.status(OK).json(events);
  }
);

/**
 * Controller to get events by attendee ID.
 */
export const getEventsByAttendeesId = catchError(
  async (req: Request, res: Response) => {
    const { attendeeId } = req.params;
    const events = await EventService.getEventsByAttendee(attendeeId);
    res.status(OK).json(events);
  }
);

/**
 * Controller to create a new event.
 */
export const createEvent = catchError(async (req: Request, res: Response) => {
  // 1. Start with everything that came in the body:
  const eventData: any = { ...req.body };

  const organizerId = eventData.organizerId;

  // 2. If multer found a file, stash it as a Buffer + contentType
  if (req.file) {
    const compressedBuffer = await sharp(req.file.buffer)
      .resize({ width: 800 }) // Resize to 800px width, maintain aspect ratio
      .jpeg({ quality: 75 }) // Compress to 75% quality as JPEG
      .toBuffer();

    eventData.imageUrl = {
      data: compressedBuffer,
      contentType: 'image/jpeg',
    };
  }

  // Settings backend call to check if the user is allowed to create events
  // as well as the server settings before creating an event
  const settings = await SettingsService.getSettings();

  const disabledAccounts = settings.disabledAccounts;

  const isPrivateAllowed = settings.allowPrivateEvents;
  const isPublicAllowed = settings.allowPublicEvents;

  if (eventData.type === 'Private' && !isPrivateAllowed) {
    return res.status(403).json({
      message: 'Private events are not allowed.',
    });
  }

  if (eventData.type === 'Public' && !isPublicAllowed) {
    return res.status(403).json({
      message: 'Public events are not allowed.',
    });
  }

  if (disabledAccounts.includes(organizerId)) {
    return res.status(403).json({
      message: 'Your account is disabled. Please contact support.',
    });
  }

  const maxEventsPerUser = settings.maxEventsPerUser;

  const currentEventsCount = await EventModel.countDocuments({ organizerId });

  // 3. Check if the user has reached the limit
  if (currentEventsCount >= maxEventsPerUser) {
    return res.status(403).json({
      message: `You have reached the max number of events (${maxEventsPerUser}).`,
    });
  }

  // 3. Delegate to the service, create new event
  const newEvent = await EventService.createEvent(eventData);

  // 4. Construct a public URL for the client to fetch that image later
  //    (we'll wire up GET /api/events/:id/image in your router/controller)
  const imageUrl = req.file
    ? `${req.protocol}://${req.get('host')}/api/events/${newEvent._id}/image`
    : undefined;

  // 5. Return the saved document *plus* the imageUrl
  res.status(CREATED).json({
    ...newEvent.toObject(), // spread your full document
    imageUrl, // override/add this helper field
  });
});

/**
 * Controller to add an attendee to an event.
 */
export const addAttendee = catchError(async (req: Request, res: Response) => {
  const { eventId, userId } = req.params;
  const updatedEvent = await EventService.addAttendee(eventId, userId);
  res.status(OK).json(updatedEvent);
});

/**
 * Controller to delete an event by its ID.
 */
export const deleteEvent = catchError(async (req: Request, res: Response) => {
  const { id } = req.params;
  await EventService.deleteEvent(id);
  res.status(OK).json({ message: 'Successfully deleted your event' });
});

/**
 * Controller to delete an event by organizer ID and event ID.
 */
export const deleteEventByOrganizerId = catchError(
  async (req: Request, res: Response) => {
    const { organizerId, eventId } = req.params;
    const deletedEvent = await EventService.deleteEventByOrganizer(
      eventId,
      organizerId
    );
    res.status(OK).json(deletedEvent);
  }
);

/**
 * Controller to remove an attendee from an event.
 */
export const deleteAttendee = catchError(
  async (req: Request, res: Response) => {
    const { eventId, userId } = req.params;
    const updatedEvent = await EventService.removeAttendee(eventId, userId);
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
