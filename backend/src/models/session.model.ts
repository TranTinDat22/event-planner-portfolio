import mongoose, { Document, Schema, Model } from "mongoose";
import { getThirtyDaysFromNow } from "@/utils/date";
import { get } from "http";

/**
 * Interface representing a Session document in MongoDB.
 */
export interface SessionDocument extends Document {
    userId: mongoose.Types.ObjectId;
    userAgent?: string;
    createdAt: Date;
    expiresAt: Date;
}

/**
 * Mongoose schema for the Session model.
 */
const sessionSchema: Schema<SessionDocument> = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            index: true,
            required: true,
        },
        userAgent: {
            type: String,
        },
        createdAt: {
            type: Date,
            required: true,
            default: Date.now,
        },
        expiresAt: {
            type: Date,
            required: true,
            default: getThirtyDaysFromNow,
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt fields automatically
    }
);

/**
 * Session model.
 */
const SessionModel: Model<SessionDocument> = mongoose.model<SessionDocument>(
    "Session",
    sessionSchema
);

export default SessionModel;
