// models/joinRequest.model.ts

import { RequestStatus } from "@/enums/request.enums";
import mongoose, { Schema, Document } from "mongoose";

/**
 * Interface representing a JoinRequest document in MongoDB.
 */
export interface JoinRequestDocument extends Document {
    eventId: mongoose.Types.ObjectId;
    attendeeId: mongoose.Types.ObjectId;
    status: RequestStatus;
}

/**
 * Mongoose schema for JoinRequest.
 */
const JoinRequestSchema = new Schema<JoinRequestDocument>(
    {
        eventId: {
            type: Schema.Types.ObjectId,
            ref: "Event",
            required: true,
        },
        attendeeId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        status: {
            type: String,
            enum: Object.values(RequestStatus),
            default: RequestStatus.PENDING,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

/**
 * Mongoose model for JoinRequest.
 */
const JoinRequestModel = mongoose.model<JoinRequestDocument>(
    "JoinRequest",
    JoinRequestSchema
);

export default JoinRequestModel;
