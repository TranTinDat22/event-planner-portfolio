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
 * @route   GET /events/:id
 * @desc    Get event by ID
 */
router.get("/:id", getEventById);

/**
 * @route   GET /events/organizer/:organizer_id
 * @desc    Get events by organizer ID
 */
router.get("/organizer/:organizer_id", getEventsByOrganizerId);

/**
 * @route   GET /events/attendees/:attendee_id
 * @desc    Get events by attendee ID
 */
router.get("/attendees/:attendee_id", getEventsByAttendeesId);

/**
 * @route   POST /events
 * @desc    Create a new event
 */
router.post("/", authenticate, upload.single("events"), createEvent);

/**
 * @route   POST /events/:event_id/attendees/:user_id
 * @desc    Add attendee to event
 */
router.post("/:event_id/attendees/:user_id", authenticate, addAttendee);

/**
 * @route   PATCH /events/:event_id/attendees/:user_id
 * @desc    Remove attendee from event
 */
router.patch("/:event_id/attendees/:user_id", authenticate, deleteAttendee);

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
 * @route   DELETE /events/:event_id/organizer/:organizer_id
 * @desc    Delete event by organizer ID
 */
router.delete("/:event_id/organizer/:organizer_id", authenticate, deleteEventByOrganizerId);

export default router;
