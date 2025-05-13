import {
    createMessage,
    getMessages,
    updateMessage,
    deleteMessage,
} from "@/controllers/messages.controller";
import express from "express";
import authorizeDiscussionAccess from "@/middleware/authorizeDiscussionAccess";

const router = express.Router();

// Create new message function
router.post(
    "/newMessage",
    authorizeDiscussionAccess,
    createMessage
);

// Get all messages
router.get(
    "/:discussionId",
    authorizeDiscussionAccess,
    getMessages
);

// Update message
router.put("/:messageId", updateMessage);

// Delete message
router.delete("/:messageId", deleteMessage);

export default router;
