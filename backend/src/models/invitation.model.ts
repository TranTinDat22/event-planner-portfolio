import mongoose, { Document, Schema, model, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";
// Define TypeScript interface for the document
export interface IInvitation extends Document {
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    rsvpStatus: String;
    event: Types.ObjectId;
}

// Define Mongoose schema
const invitationSchema: Schema<IInvitation> = new Schema({
    ...baseSchemaFields,
    rsvpStatus: {
        type: String,
        default: "pending",
    },
    event: {
        type: Schema.Types.ObjectId,
        ref: "Event",
        required: false,
    },
});

// Export the model
const Invitation = mongoose.model<IInvitation>("Invitation", invitationSchema);
export default Invitation;
