import mongoose, { Document, Schema, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";
import {
    NotificationStatus,
    NotificationType,
} from "@/enums/notification.enums";

/**
 * Interface representing a Notification document in MongoDB.
 */
export interface INotification extends Document {
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    status: string;
    type: string;
    event: Types.ObjectId;
}

/**
 * Mongoose schema for Notification.
 */
const notificationSchema = new Schema<INotification>({
    ...baseSchemaFields,
    status: {
        type: String,
        enum: Object.values(NotificationStatus),
        default: NotificationStatus.UNREAD,
        required: true,
    },
    type: {
        type: String,
        enum: Object.values(NotificationType),
        required: true,
    },
});

/**
 * Notification model.
 */
const Notification = mongoose.model<INotification>(
    "Notification",
    notificationSchema
);

export default Notification;
