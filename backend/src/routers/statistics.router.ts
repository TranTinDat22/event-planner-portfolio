import express from "express";
import { getAdminStatistics } from "@/controllers/statistics.controller";

const router = express.Router();

/** Retrieve statistics for admin */
router.get("/", getAdminStatistics);

export default router;
