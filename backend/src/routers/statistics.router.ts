import express from "express";
import {
    getAllStatistics,
    getDiscussionStatistics,
    getEventStatistics,
    getInvitationStatistics,
    getUserStatistics,
    getNotificationStatistics
} from "@/controllers/statistics.controller";

const router = express.Router();

// Prefix all statistics routes with '/stats'
const statsRouter = express.Router();

/**
 * @route   GET /stats/all
 * @desc    Retrieve all statistics for admin
 */
statsRouter.get("/all", getAllStatistics);

/**
 * @route   GET /stats/discussion
 * @desc    Retrieve discussion-related statistics
 */
statsRouter.get("/discussion", getDiscussionStatistics);

/**
 * @route   GET /stats/event
 * @desc    Retrieve event-related statistics
 */
statsRouter.get("/event", getEventStatistics);

/**
 * @route   GET /stats/invitation
 * @desc    Retrieve invitation-related statistics
 */
statsRouter.get("/invitation", getInvitationStatistics);

/**
 * @route   GET /stats/user
 * @desc    Retrieve user-related statistics
 */
statsRouter.get("/user", getUserStatistics);


/**
 * @route   GET /stats/notification
 * @desc    Retrieve notification-related statistics
 */
statsRouter.get("/notification", getNotificationStatistics);

// Mount the statsRouter under '/stats' prefix
router.use("/stats", statsRouter);

export default router;
