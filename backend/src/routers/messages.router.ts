import {
  createMessage,
  getMessages,
  updateMessage,
  deleteMessage,
} from "../controllers/messages.controller";
import express from "express";
import authorizeDiscussionAccess from "../middleware/authorizeDiscussionAccess";
import authenticate from "../middleware/authenticate";

const router = express.Router();

router.post("/", authenticate, authorizeDiscussionAccess, createMessage);

router.get(
  "/:discussionId",
  authenticate,
  authorizeDiscussionAccess,
  getMessages
);

router.put("/:messageId", authenticate, updateMessage);

router.delete("/:messageId", authenticate, deleteMessage);

export default router;
