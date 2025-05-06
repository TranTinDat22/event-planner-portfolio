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

const router = express.Router();

// Get all invitations
router.get("/", getAllInvitation);

// Get a single invitation by ID
router.get("/:id", getInvitationByID);

// Create an invitation
router.post("/", createInvitation);

// Get an invitation by the senderID
router.get("/sender/:id", getInvitationBySender)

// Get an Invitation by the receiverID
router.get("/receiver/:id", getInvitationByReceiver)

// Response to an Invitation (Update the RSVP status)
router.patch("/:id/:decision", responseToInvitation)

export default router;
