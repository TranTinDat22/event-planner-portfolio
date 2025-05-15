import express from "express";
import {
    createUpdateNotification,
    createCancelNotification,
    createGeneralNotification,
    createReminderNotification,
    getNotificationsByUser,
    markNotificationAsRead,
    getAllNotifications
} from "../controllers/notification.controller"
import authenticate from "@/middleware/authenticate";

const router = express.Router();


// Create an Notifications
router.post("/general/", authenticate, createGeneralNotification)

// Create an Notifications
router.post("/update/", authenticate, createUpdateNotification)

// Cancel an Notifications
router.post("/cancel/", authenticate, createCancelNotification)

// Create an Notifications
router.post("/reminder/", authenticate, createReminderNotification)

// Get all notification
router.get("/:userId", authenticate, getNotificationsByUser);

// Mark as read function 
router.patch("/mark-as-read/:id", markNotificationAsRead);

// Get all Notification
router.get("/", getAllNotifications)
export default router;
