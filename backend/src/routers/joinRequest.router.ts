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

const router = express.Router();

/**
 * @route   GET /all
 * @desc    Get all join requests
 * @access  Protected
 */
router.get("/all", authenticate, getAllJoinRequests);

/**
 * @route   GET /:id
 * @desc    Get a single join request by ID
 * @access  Protected
 */
router.get("/:id", authenticate, getJoinRequestById);

/**
 * @route   GET /event/:eventId
 * @desc    Get all join requests for a specific event
 * @access  Public
 */
router.get("/event/:eventId", getJoinRequestsByEventId);

/**
 * @route   GET /attendee/:attendeeId
 * @desc    Get all join requests for a specific attendee
 * @access  Public
 */
router.get("/attendee/:attendeeId", getJoinRequestsByAttendeeId);

/**
 * @route   POST /
 * @desc    Create a new join request
 * @access  Protected
 */
router.post("/", authenticate, createJoinRequest);

/**
 * @route   PATCH /:requestId/:decision
 * @desc    Respond to a join request (update RSVP status)
 * @access  Protected
 */
router.patch("/:requestId/:decision", authenticate, respondToJoinRequest);

export default router;