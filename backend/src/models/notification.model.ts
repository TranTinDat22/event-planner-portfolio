import mongoose, { Document, Schema, model, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";

export interface INotification extends Document {
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    rsvpStatus: String;
    type: String;
    event: Types.ObjectId;
}
const notificationSchema = new Schema<INotification>({
    ...baseSchemaFields,
    type: {
        type: String,
        enum: ["info", "warning", "event", "system"],
        required: true,
    },
});

const Notification = mongoose.model<INotification>(
    "Notification",
    notificationSchema
);
export default Notification;
