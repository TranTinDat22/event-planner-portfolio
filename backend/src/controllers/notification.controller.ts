import { Request, Response } from "express";
import mongoose from "mongoose";
import UserModel from "@/models/users.model";
import { OK, BAD_REQUEST, CREATED, NOT_FOUND } from "@/constants/http";
import appAssert from "@/utils/appAssert";
import Notification, { INotification } from "@/models/notification.model";
import {
    NotificationStatus,
    NotificationType,
} from "@/enums/notification.enums";
import { validateNotificationBody } from "@/helpers/notification.validator";
import catchErrors from "@/utils/catchErrors";

/**
 * Create a notification of type CANCEL.
 */
export const createCancelNotification = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { title, description, receiverId } = req.body;
        if (!validateNotificationBody(req.body, res)) return;

        const sender = await UserModel.findById(req.userId);
        appAssert(sender, BAD_REQUEST, "Missing sender ID");

        const notification: INotification = await Notification.create({
            title,
            description,
            senderId: sender._id,
            receiverId,
            status: NotificationStatus.UNREAD,
            type: NotificationType.CANCEL,
        });

        res.status(CREATED).json(notification);
    }
);

/**
 * Create a notification of type UPDATE.
 */
export const createUpdateNotification = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { title, description, receiverId } = req.body;
        if (!validateNotificationBody(req.body, res)) return;

        const sender = await UserModel.findById(req.userId);
        appAssert(sender, BAD_REQUEST, "Missing sender ID");

        const notification: INotification = await Notification.create({
            title,
            description,
            senderId: sender._id,
            receiverId,
            status: NotificationStatus.UNREAD,
            type: NotificationType.UPDATE,
        });

        res.status(CREATED).json(notification);
    }
);

/**
 * Create a notification of type GENERAL.
 */
export const createGeneralNotification = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { title, description, receiverId } = req.body;
        if (!validateNotificationBody(req.body, res)) return;

        const sender = await UserModel.findById(req.userId);
        appAssert(sender, BAD_REQUEST, "Missing sender ID");

        const notification: INotification = await Notification.create({
            title,
            description,
            senderId: sender._id,
            receiverId,
            status: NotificationStatus.UNREAD,
            type: NotificationType.GENERAL,
        });

        res.status(CREATED).json(notification);
    }
);

/**
 * Create a notification of type REMINDER.
 */
export const createReminderNotification = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { title, description, receiverId } = req.body;
        if (!validateNotificationBody(req.body, res)) return;

        const sender = await UserModel.findById(req.userId);
        appAssert(sender, BAD_REQUEST, "Missing sender ID");

        const notification: INotification = await Notification.create({
            title,
            description,
            senderId: sender._id,
            receiverId,
            status: NotificationStatus.UNREAD,
            type: NotificationType.REMINDER,
        });

        res.status(CREATED).json(notification);
    }
);

/**
 * Get all notifications for a specific user.
 */
export const getNotificationsByUser = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { userId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            res.status(NOT_FOUND).json({ error: "Invalid user ID" });
            return;
        }

        const notifications = await Notification.find({
            receiverId: new mongoose.Types.ObjectId(userId),
        }).sort({ createdAt: -1 });

        res.status(OK).json(notifications);
    }
);

/**
 * Mark a notification as read.
 */
export const markNotificationAsRead = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(BAD_REQUEST).json({ error: "Invalid notification ID" });
            return;
        }

        const notification = await Notification.findById(id);
        appAssert(notification, BAD_REQUEST, "Notification not found");

        const updatedNotification = await Notification.findByIdAndUpdate(
            id,
            { status: NotificationStatus.READ },
            { new: true }
        );

        if (!updatedNotification) {
            res.status(NOT_FOUND).json({ error: "Notification not found" });
            return;
        }

        res.status(OK).json(updatedNotification);
    }
);

/**
 * Get all notifications (for management).
 */
export const getAllNotifications = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        const notifications = await Notification.find({}).sort({
            createdAt: -1,
        });
        res.status(OK).json(notifications);
    }
);
