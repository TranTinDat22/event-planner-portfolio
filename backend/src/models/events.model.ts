import mongoose, { Document, Schema, model } from "mongoose";
import { userModel } from "@/users.model"; // Adjust the path as necessary

// 1. Define the TypeScript interface for the event document
export interface EventDocument extends mongoose.Document {
    title: string;
    start_time: string;
    end_time: string;
    type: string;
    location: string;
    description: string;
    image_url: string;
    organizer_id: mongoose.Schema.Types.ObjectId; // Users collection
    date: Date;
    createdAt: Date;
    updatedAt: Date;
    theme: string;
    status: string;
    attendees?: mongoose.Schema.Types.ObjectId[];
}

// 2. Define the Mongoose schema
export const eventSchema: Schema = new Schema<EventDocument>(
    {
        title: { type: String, required: true },
        start_time: { type: String, required: true },
        end_time: { type: String, required: true },
        date: { type: Date, required: true },
        type: { type: String, required: true },
        location: { type: String, required: true },
        description: { type: String, required: true },
        image_url: { type: String },
        organizer_id: {
            type: mongoose.Schema.Types.ObjectId,
            required: "User",
        },
        status: { type: String, required: true },
        theme: { type: String },
        attendees: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User", // Users collection
            },
        ],
    },
    {
        timestamps: true, // adds createdAt and updatedAt
    }
);

// 3. Export the model
const EventModel = model<EventDocument>("Event", eventSchema);
export default EventModel;
