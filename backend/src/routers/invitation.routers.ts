import express from "express";
import {
    getAllInvitations,
    getInvitationById,
    createInvitation,
    respondToInvitation,
    getInvitationsBySender,
    getInvitationsByReceiver,
    getInvitationsByUser,
    getInvitationsByEventId,
} from "@/controllers/invitation.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

/**
 * @route   GET /invitations
 * @desc    Get all invitations
 */
router.get("/", getAllInvitations);

/**
 * @route   GET /invitations/:id
 * @desc    Get a single invitation by ID
 */
router.get("/:id", getInvitationById);

/**
 * @route   POST /invitations
 * @desc    Create a new invitation
 * @access  Protected
 */
router.post("/", authenticate, createInvitation);


/**
 * @route   GET /invitations/user/:userId
 * @desc    Get all invitations for a user by userId
 */
router.get("/user/:userId", getInvitationsByUser);

/**
 * @route   GET /invitations/sender/:senderId
 * @desc    Get all invitations sent by a sender
 */
router.get("/sender/:senderId", getInvitationsBySender);

/**
 * @route   GET /invitations/receiver/:receiverId
 * @desc    Get all invitations received by a receiver
 */
router.get("/receiver/:receiverId", getInvitationsByReceiver);

/**
 * @route   GET /invitations/event/:eventId
 * @desc    Get all invitations for an event
 */
router.get("/event/:eventId", getInvitationsByEventId);

/**
 * @route   PATCH /invitations/:invitationId/:decision
 * @desc    Respond to an invitation (update RSVP status)
 * @access  Protected
 */
router.patch("/:invitationId/:decision", authenticate, respondToInvitation);

export default router;
