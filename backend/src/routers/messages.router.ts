import {
    createMessage,
    getMessages,
    updateMessage,
    deleteMessage,
} from "@/controllers/messages.controller";
import express from "express";
import authorizeDiscussionAccess from "@/middleware/authorizeDiscussionAccess";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

// Create new message function
router.post(
    "/newMessage",
    authenticate,
    authorizeDiscussionAccess,
    createMessage
);

// Get all messages
router.get(
    "/:discussionId",
    authenticate,
    authorizeDiscussionAccess,
    getMessages
);

// Update message
router.put("/:messageId", authenticate, updateMessage);

// Delete message
router.delete("/:messageId", authenticate, deleteMessage);

export default router;
