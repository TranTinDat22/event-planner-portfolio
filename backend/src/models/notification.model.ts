import mongoose, { Document, Schema, model, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";
import { NotificationStatus } from "@/enums/notification.enums";
export interface INotification extends Document {
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    status: String;
    type: String;
    event: Types.ObjectId;
}
const notificationSchema = new Schema<INotification>({
    ...baseSchemaFields,
    status: {
        type: String,
        enum: Object.values(NotificationStatus),
        default: NotificationStatus.UNREAD,
    },
    type: {
        type: String,
        enum: ["update", "general", "reminder", "cancel"],
        required: true,
    },
});

const Notification = mongoose.model<INotification>(
    "Notification",
    notificationSchema
);
export default Notification;
