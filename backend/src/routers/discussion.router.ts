import express from 'express';
import { createDiscussion, getAllDiscussions } from '../controllers/discussion.controller';
import authenticate from '../middleware/authenticate';
import { protectRoute } from '../middleware/protectRoute';

const router = express.Router();

router.post("/events/:eventId/discussions", protectRoute, createDiscussion);
router.get("/all", authenticate, getAllDiscussions); //getAllDiscussions for Admin
export default router;