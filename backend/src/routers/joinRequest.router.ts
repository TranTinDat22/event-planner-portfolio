import express from "express";
import {
    getAllRequests,
    getRequestById,
    getRequestsByEventId,
    getRequestsByAttendeeId,
    createRequest,
    responseToRequest,
} from "@/controllers/joinRequest.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

// Get All Requests
router.get("/all", authenticate, getAllRequests);

// Get single request by ID
router.get("/:id", authenticate, getRequestById);

// Get all requests by eventId
router.get("/event/:event_id", getRequestsByEventId);

// Get all requests by attendeeId
router.get("/attendee/:attendee_id", getRequestsByAttendeeId);

// Create new request
router.post("/", authenticate, createRequest);

// Response to an Request (Update the RSVP status)
router.patch("/:requestId/:decision", authenticate, responseToRequest);

export default router;