import express from "express";
import {
    createUpdateNotification,
    createCancelNotification,
    createGeneralNotification,
    createReminderNotification,
    getNotificationsByUser,
    markNotificationAsRead,
    getAllNotifications
} from "../controllers/notification.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

/**
 * @route   POST /notifications/general
 * @desc    Create a general notification
 * @access  Protected
 */
router.post("/general", authenticate, createGeneralNotification);

/**
 * @route   POST /notifications/update
 * @desc    Create an update notification
 * @access  Protected
 */
router.post("/update", authenticate, createUpdateNotification);

/**
 * @route   POST /notifications/cancel
 * @desc    Create a cancel notification
 * @access  Protected
 */
router.post("/cancel", authenticate, createCancelNotification);

/**
 * @route   POST /notifications/reminder
 * @desc    Create a reminder notification
 * @access  Protected
 */
router.post("/reminder", authenticate, createReminderNotification);

/**
 * @route   GET /notifications/:userId
 * @desc    Get notifications by user ID
 * @access  Protected
 */
router.get("/:userId", authenticate, getNotificationsByUser);

/**
 * @route   PATCH /notifications/mark-as-read/:id
 * @desc    Mark a notification as read
 * @access  Public (consider protecting if needed)
 */
router.patch("/mark-as-read/:id", markNotificationAsRead);

/**
 * @route   GET /notifications
 * @desc    Get all notifications
 * @access  Public (consider protecting if needed)
 */
router.get("/", getAllNotifications);

export default router;
