import express from "express";
import {
  createDiscussion,
  getAllDiscussions,
  getDiscussionById,
  getDiscussionsByOrganizerId,
  getDiscussionsByEventId,
} from "../controllers/discussion.controller";
import authenticate from "../middleware/authenticate";
import { protectRoute } from "../middleware/protectRoute";

const router = express.Router();

router.post("/", protectRoute, createDiscussion);

// Get All Discussions
router.get("/all", authenticate, getAllDiscussions);

// Get single discussion by ID
router.get("/:id", authenticate, getDiscussionById);

// Get discussions by organizer userId
router.get("/organizer/:organizerId", authenticate, getDiscussionsByOrganizerId);

// Get discussions by eventId
router.get("/event/:eventId", authenticate, getDiscussionsByEventId);

export default router;
