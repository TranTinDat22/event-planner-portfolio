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
    
} from "@/controllers/events.controller"; // Make sure this path and file exist
import upload from "@/utils/multer";
import authenticate from "@/middleware/authenticate";

const router: Router = express.Router();

// Route definitions
router.get("/", getAllEvents); // Get all events
router.get("/:id", getEventById); // Get event by ID
router.get("/organizer/:organizer_id", getEventsByOrganizerId); // Get events by organizer ID
router.get("/attendees/:attendee_id", getEventsByAttendeesId); // Get events by attendee ID 




router.post("/", upload.single("events"), createEvent); // create an event
router.post("/:event_id/attendees/:user_id", addAttendee); // Add attendee to event

router.delete("/:id", authenticate, deleteEvent); // delete event by ID
router.delete("/:event_id/organizer/:organizer_id", authenticate, deleteEventByOrganizerId); // Delete event by organizer ID

router.patch("/:event_id/attendees/:user_id", authenticate, deleteAttendee); // Remove attendee from event
router.patch("/:id", authenticate, updateEvent); // Update event by ID

export default router;
