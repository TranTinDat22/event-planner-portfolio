import mongoose, { Document, Schema, model, Types } from "mongoose";
import { baseSchemaFields } from "@/models/base.model";
import { InvitationStatus } from "@/enums/invitation.enums";

/**
 * Interface representing an Invitation document in MongoDB.
 */
export interface IInvitation extends Document {
    title: string;
    date?: Date;
    description: string;
    createdAt?: Date;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    rsvpStatus: string;
    event: Types.ObjectId;
}

/**
 * Mongoose schema for the Invitation model.
 */
const invitationSchema = new Schema<IInvitation>(
    {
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
    },
    {
        timestamps: true, // Automatically manage createdAt and updatedAt fields
    }
);

// Export the Invitation model
const Invitation = model<IInvitation>("Invitation", invitationSchema);

export default Invitation;
