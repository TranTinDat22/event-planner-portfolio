import express from "express";
import {
  getAllDiscussions,
  getDiscussionById,
  getDiscussionsByOrganizerId,
  getDiscussionsByEventId,
  createDiscussion,
  updateDiscussion,
} from "../controllers/discussion.controller";
import authenticate from "../middleware/authenticate";
import { protectRoute } from "../middleware/protectRoute";

const router = express.Router();

// Get All Discussions
router.get("/all", authenticate, getAllDiscussions);

// Get single discussion by ID
router.get("/:id", authenticate, getDiscussionById);

// Get discussions by organizer userId
router.get(
  "/organizer/:organizerId",
  authenticate,
  getDiscussionsByOrganizerId
);

// Get discussions by eventId
router.get("/event/:eventId", authenticate, getDiscussionsByEventId);

// Create new discussion
router.post("/", protectRoute, createDiscussion);

// Update discussion
router.patch("/:id", protectRoute, updateDiscussion);

export default router;
