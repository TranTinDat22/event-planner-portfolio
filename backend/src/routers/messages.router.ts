import express from "express";
import {
    createMessage,
    getMessages,
    updateMessage,
    deleteMessage,
} from "@/controllers/messages.controller";
import authorizeDiscussionAccess from "@/middleware/authorizeDiscussionAccess";

const router = express.Router();

/**
 * @route   POST /newMessage
 * @desc    Create a new message in a discussion
 * @access  Protected (requires discussion access)
 */
router.post(
    "/newMessage",
    authorizeDiscussionAccess,
    createMessage
);

/**
 * @route   GET /:discussionId
 * @desc    Get all messages for a discussion
 * @access  Protected (requires discussion access)
 */
router.get(
    "/:discussionId",
    authorizeDiscussionAccess,
    getMessages
);

/**
 * @route   PUT /:messageId
 * @desc    Update a specific message
 * @access  Protected (implement authorization as needed)
 */
router.put(
    "/:messageId",
    updateMessage
);

/**
 * @route   DELETE /:messageId
 * @desc    Delete a specific message
 * @access  Protected (implement authorization as needed)
 */
router.delete(
    "/:messageId",
    deleteMessage
);

export default router;
