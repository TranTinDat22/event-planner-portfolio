import express from "express";
import {
    getAllDiscussions,
    getDiscussionById,
    getDiscussionsByOrganizerId,
    getDiscussionsByEventId,
    createDiscussion,
    updateDiscussion,
} from "@/controllers/discussion.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

/**
 * @route   GET /all
 * @desc    Get all discussions
 * @access  Private
 */
router.get("/all", authenticate, getAllDiscussions);

/**
 * @route   GET /:id
 * @desc    Get a single discussion by ID
 * @access  Private
 */
router.get("/:id", authenticate, getDiscussionById);

/**
 * @route   GET /organizer/:organizerId
 * @desc    Get discussions by organizer userId
 * @access  Private
 */
router.get(
    "/organizer/:organizerId",
    authenticate,
    getDiscussionsByOrganizerId
);

/**
 * @route   GET /event/:eventId
 * @desc    Get discussions by eventId
 * @access  Private
 */
router.get("/event/:eventId", authenticate, getDiscussionsByEventId);

/**
 * @route   POST /
 * @desc    Create a new discussion
 * @access  Public
 */
router.post("/", createDiscussion);

/**
 * @route   PATCH /:id
 * @desc    Update a discussion
 * @access  Public
 */
router.patch("/:eventId", updateDiscussion);

export default router;
