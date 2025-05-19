import mongoose, { Document, Schema } from "mongoose";

/**
 * Interface representing a Discussion document in MongoDB.
 */
export interface IDiscussion extends Document {
    title: string; // Title of the discussion
    content?: string; // Optional: brief description of the topic
    eventId: mongoose.Types.ObjectId; // Associated event
    organizerId: mongoose.Types.ObjectId; // User who started the discussion
    attendees?: mongoose.Types.ObjectId[]; // Users participating in the discussion
    createdAt?: Date; // Timestamp of creation
    updatedAt?: Date; // Timestamp of last update
    isLocked: boolean; // Whether new messages can be added
}

/**
 * Mongoose schema for the Discussion model.
 */
const DiscussionSchema: Schema<IDiscussion> = new Schema(
    {
        organizerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            trim: true,
        },
        attendees: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        isLocked: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

/**
 * Discussion model.
 */
const DiscussionModel = mongoose.model<IDiscussion>(
    "Discussion",
    DiscussionSchema
);

export default DiscussionModel;
