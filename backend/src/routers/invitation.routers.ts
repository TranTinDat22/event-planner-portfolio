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
import model from "@/models/invitation.model"; // Optional if used elsewhere
import authenticate from "@/middleware/authenticate";

const router = express.Router();

// Get all invitations
router.get("/", getAllInvitations);

// Get a single invitation by ID
router.get("/:id", getInvitationById);

// Create an invitation
router.post("/", authenticate, createInvitation);

// Get all invitation by the userId
router.get("/userId/:userId", getInvitationsByUser);

// Get all invitation by the senderID
router.get("/sender/:senderID1", getInvitationsBySender);

// Get all Invitation by the recieverID
router.get("/receiver/:receiverId1", getInvitationsByReceiver);

// Get all Invitations by eventId
router.get("/event/:eventId", getInvitationsByEventId);

// Response to an Invitation (Update the RSVP status)
router.patch("/:invitationId/:decision", authenticate, respondToInvitation);

export default router;
