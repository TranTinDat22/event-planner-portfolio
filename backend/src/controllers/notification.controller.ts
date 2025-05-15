import { Request, Response } from "express";
import mongoose from "mongoose";
import UserModel from "@/models/users.model";
import { BAD_REQUEST, CONFLICT, CREATED, NOT_FOUND } from "@/constants/http";
import appAssert from "@/utils/appAssert";
import Notification, { INotification } from "@/models/notification.model";
import {
    NotificationStatus,
    NotificationType,
} from "@/enums/notification.enums";
import { validateNotificationBody } from "@/helpers/notification.validator";

// create an notification for cancel type
export const createNotificationForCancel = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { title, description, receiverId } = req.body;
    if (!validateNotificationBody(req.body, res)) return;

    try {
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
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

// create an notification for update type
export const createNotificationForUpdate = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { title, description, receiverId } = req.body;
    if (!validateNotificationBody(req.body, res)) return;

    try {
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
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createNotificationForGeneral = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { title, description, receiverId } = req.body;
    if (!validateNotificationBody(req.body, res)) return;

    try {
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
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createNotificationForReminder = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { title, description, receiverId } = req.body;
    if (!validateNotificationBody(req.body, res)) return;

    try {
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
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getNotificationByUser = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        res.status(NOT_FOUND).json({ error: "id is invalid" });
    }
    try {
        const notificationsSenders = await Notification.find({
            receiverId: new mongoose.Types.ObjectId(userId),
        }).sort({ createdAt: -1 });
        res.status(200).json(notificationsSenders);
        return;
    } catch (error: any) {
        res.status(500).json({ error: error.error.message });
    }
};

export const markreadNotification = async (
    req: Request,
    res: Response
): Promise<void> => {
    const { id } = req.params;

    // Validate input
    if (!mongoose.Types.ObjectId.isValid(id)) {
        res.status(BAD_REQUEST).json({ error: "Invalid invitaiton ID" });
        return;
    }

    const notificationObj = await Notification.findById(id);
    appAssert(notificationObj, BAD_REQUEST, "notification not found");
    try {
        const updatedNotification = await Notification.findOneAndUpdate(
            {
                _id: id,
            },
            { status: NotificationStatus.READ }
        );

        if (!updatedNotification) {
            res.status(404).json({ error: "Notification not found" });
            return;
        }
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

//Get all notification (for management)

export const getAllNotification = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const notifications = await Notification.find({}).sort({
            createdAt: -1,
        });
        res.status(200).json(notifications);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
