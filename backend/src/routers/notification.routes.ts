import express from "express";
import {
    createNotificationForUpdate,
    createNotificationForReminder,
    createNotificationForGeneral,
    createNotificationForCancel,
    getNotificationByUser,
    markreadNotification,
    getAllNotification
} from "../controllers/notification.controller"
import authenticate from "@/middleware/authenticate";

const router = express.Router();


// Create an Notifications
router.post("/general/", authenticate, createNotificationForGeneral)

// Create an Notifications
router.post("/update/", authenticate, createNotificationForUpdate)

// Create an Notifications
router.post("/cancel/", authenticate, createNotificationForCancel)

// Create an Notifications
router.post("/reminder/", authenticate, createNotificationForReminder)

// Get all notification
router.get("/:userId", authenticate, getNotificationByUser);

// Mark as read function 
router.patch("/mark-as-read/:id", markreadNotification);

// Get all Notification
router.get("/", getAllNotification)
export default router;
