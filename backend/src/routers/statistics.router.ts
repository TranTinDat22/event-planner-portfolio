import express from "express";
import {
    getAllStatistics,
    getDiscussionStatistics,
    getEventStatistics,
    getInvitationStatistics,
    getUserStatistics,
} from "@/controllers/statistics.controller";

const router = express.Router();

// Add '/stats' prefix to all routes
router.use("/stats", (req, res, next) => {
    next();
});

/** Retrieve statistics for admin */
router.get("/all", getAllStatistics); // tại event hông retrive nên cía này hông sài được
router.get("/discussion", getDiscussionStatistics); //topBoards với topContributors hông retrieve được được
router.get("/event", getEventStatistics); // Lỗi qq gì đó dont know, hông retrieve được
router.get("/invitation", getInvitationStatistics); // Hông tính được time :v do toàn pending
router.get("/user", getUserStatistics); // Hông lấy được role :V dont know why

export default router;
