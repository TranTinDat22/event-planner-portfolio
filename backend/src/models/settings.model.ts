import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Interface representing a Setting document in MongoDB.
 */
export interface ISetting extends Document {
    maxEventsPerUser: number;
    maxInvitationsPerEvent: number;
    disabledAccounts: string[];
    allowPublicEvents: boolean;
    allowPrivateEvents: boolean;
    updatedAt: Date;
}

/**
 * Mongoose schema for application settings.
 */
const SettingSchema: Schema<ISetting> = new Schema(
    {
        maxEventsPerUser: {
            type: Number,
            required: true,
            default: 5,
        },
        maxInvitationsPerEvent: {
            type: Number,
            required: true,
            default: 20,
        },
        disabledAccounts: {
            type: [String], // Stores user IDs as strings
            default: [],
        },
        allowPublicEvents: {
            type: Boolean,
            required: true,
            default: true,
        },
        allowPrivateEvents: {
            type: Boolean,
            required: true,
            default: true,
        },
        updatedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: false, // updatedAt is managed manually
        collection: "settings",
    }
);

/**
 * Prevents OverwriteModelError in development.
 */
const SettingModel: Model<ISetting> =
    mongoose.models.Setting ||
    mongoose.model<ISetting>("Setting", SettingSchema);

export default SettingModel;
