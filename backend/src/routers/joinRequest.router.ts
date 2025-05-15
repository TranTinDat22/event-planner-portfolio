import express from "express";
import {
    getAllJoinRequests,
    getJoinRequestById,
    getJoinRequestsByEventId,
    getJoinRequestsByAttendeeId,
    createJoinRequest,
    respondToJoinRequest,
} from "@/controllers/joinRequest.controller";
import authenticate from "@/middleware/authenticate";
import { get } from "http";

const router = express.Router();

// Get All Requests
router.get("/all", authenticate, getAllJoinRequests);

// Get single request by ID
router.get("/:id", authenticate, getJoinRequestById);

// Get all requests by eventId
router.get("/event/:event_id", getJoinRequestsByEventId);

// Get all requests by attendeeId
router.get("/attendee/:attendee_id", getJoinRequestsByAttendeeId);

// Create new request
router.post("/", authenticate, createJoinRequest);

// Response to an Request (Update the RSVP status)
router.patch("/:requestId/:decision", authenticate, respondToJoinRequest);

export default router;