import { Schema } from "mongoose";

/**
 * Common schema fields for base models.
 * Includes metadata and user references.
 */
export const baseSchemaFields = {
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    senderId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: false,
    },
    receiverId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
};
