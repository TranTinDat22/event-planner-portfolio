import mongoose from "mongoose";
import { thirtyDaysFromNow } from "@/utils/date";

// Define the session model interface
export interface sessionModel extends mongoose.Document {
    userId: mongoose.Types.ObjectId;
    userAgent?: string;
    createdAt: Date;
    expiresAt: Date;
}

// Define the session schema controlling the session data
const sessionSchema = new mongoose.Schema(
    {
        userId: {
            ref: "User",
            type: mongoose.Schema.Types.ObjectId,
            index: true,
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
            default: thirtyDaysFromNow,
        },
    },
    { timestamps: true }
);

const SessionModel = mongoose.model<sessionModel>("Session", sessionSchema);

export default SessionModel;
