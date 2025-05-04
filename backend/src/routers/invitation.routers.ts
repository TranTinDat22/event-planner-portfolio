import express from "express";
import {
  getAllInvitation,
  getInvitationByID,
  createInvitation,
  responseToInvitation,
  getInvitationBySender,
  getInvitationByReceiver
} from "../controllers/invitation.controller";
import model from "../models/invitation.model"; // Optional if used elsewhere
import authenticate from "../middleware/authenticate";

const router = express.Router();

// Get all invitations
router.get("/", getAllInvitation);

// Get a single invitation by ID
router.get("/:id", getInvitationByID);

// Create an invitation
router.post("/",authenticate, createInvitation);

// Get an invitation by the senderID
router.get("/sender/:senderID1", getInvitationBySender)

// Get an Invitation by the recieverID
router.get("/reciever/:receiverId1", getInvitationByReceiver)

// Response to an Invitaion (Update the RSVP status)
router.patch("/:invitationId/:decision",authenticate, responseToInvitation)

export default router;
