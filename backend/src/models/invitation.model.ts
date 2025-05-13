import mongoose, { Document, Schema, model, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";
import { InvitationStatus } from "@/enums/invitation.enums";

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
const invitationSchema = new Schema<IInvitation>({
    ...baseSchemaFields,
    rsvpStatus: {
        type: String,
        enum: Object.values(InvitationStatus),
        default: InvitationStatus.PENDING,
    },
    event: {
        type: Schema.Types.ObjectId,
        ref: "Event",
        required: true,
    },
});

// Export the model
const Invitation = mongoose.model<IInvitation>("Invitation", invitationSchema);
export default Invitation;
