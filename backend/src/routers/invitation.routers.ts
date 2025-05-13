import express from "express";
import {
    getAllInvitation,
    getInvitationByID,
    createInvitation,
    responseToInvitation,
    getInvitationBySender,
    getInvitationByReceiver,
    getInvitationByUser,
    getInvitationByEventId,
    createNotification,
    getNotificationByUser
} from "@/controllers/invitation.controller";
import model from "@/models/invitation.model"; // Optional if used elsewhere
import authenticate from "@/middleware/authenticate";

const router = express.Router();

// Get all invitations
router.get("/", getAllInvitation);

// Get a single invitation by ID
router.get("/:id", getInvitationByID);

// Create an invitation
router.post("/", authenticate, createInvitation);

// Create an Notifications
router.post("/notification/", authenticate, createNotification)

// Get all invitation by the userId
router.get("/userId/:userId", getInvitationByUser);

// Get all invitation by the senderID
router.get("/sender/:senderID1", getInvitationBySender);

// Get all Invitation by the recieverID
router.get("/receiver/:receiverId1", getInvitationByReceiver);

// Get all Invitations by eventId
router.get("/event/:eventId", getInvitationByEventId);

// Response to an Invitaion (Update the RSVP status)
router.patch("/:invitationId/:decision", authenticate, responseToInvitation);

// Get all notification
router.get("/notification/:userId", authenticate, getNotificationByUser);

export default router;
