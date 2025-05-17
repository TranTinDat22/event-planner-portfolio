import express, { Router } from "express";
import {
    createEvent,
    getAllEvents,
    getEventById,
    deleteEvent,
    updateEvent,
    getEventsByOrganizerId,
    getEventsByAttendeesId,
    deleteAttendee,
    addAttendee,
    deleteEventByOrganizerId,
    getEventImage,
} from "@/controllers/events.controller";
import upload from "@/utils/multer";
import authenticate from "@/middleware/authenticate";

const router: Router = express.Router();

/**
 * @route   GET /events
 * @desc    Get all events
 */
router.get("/", getAllEvents);

/**
 * @route   GET /events/:id/image
 * @desc    Get event image by fetching on the event's ID in the database
 */
router.get("/:id/image", getEventImage);

/**
 * @route   GET /events/:id
 * @desc    Get event by ID
 */
router.get("/:id", getEventById);

/**
 * @route   GET /events/organizer/:organizerId
 * @desc    Get events by organizer ID
 */
router.get("/organizer/:organizerId", getEventsByOrganizerId);

/**
 * @route   GET /events/attendees/:attendeeId
 * @desc    Get events by attendee ID
 */
router.get("/attendees/:attendeeId", getEventsByAttendeesId);

/**
 * @route   POST /events
 * @desc    Create a new event
 */
router.post("/", authenticate, upload.single("events"), createEvent);

/**
 * @route   POST /events/:eventId/attendees/:userId
 * @desc    Add attendee to event
 */
router.post("/:eventId/attendees/:userId", authenticate, addAttendee);

/**
 * @route   PATCH /events/:eventId/attendees/:userId
 * @desc    Remove attendee from event
 */
router.patch("/:eventId/attendees/:userId", authenticate, deleteAttendee);

/**
 * @route   PATCH /events/:id
 * @desc    Update event by ID
 */
router.patch("/:id", authenticate, updateEvent);

/**
 * @route   DELETE /events/:id
 * @desc    Delete event by ID
 */
router.delete("/:id", authenticate, deleteEvent);

/**
 * @route   DELETE /events/:eventId/organizer/:organizerId
 * @desc    Delete event by organizer ID
 */
router.delete(
  "/:eventId/organizer/:organizerId",
  authenticate,
  deleteEventByOrganizerId
);

export default router;
