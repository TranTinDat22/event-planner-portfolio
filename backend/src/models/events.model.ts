import mongoose, { Document, Schema, model } from 'mongoose'; 
import { userModel } from './users.model'; // Adjust the path as necessary

// 1. Define the TypeScript interface for the event document
export interface EventDocument extends mongoose.Document {
  title: string;
  start_time: string;
  end_time: string;
  is_public: boolean;
  location: string;
  description: string;
  image_url: string;
  organizer_id:  mongoose.Schema.Types.ObjectId; // Users collection
  createdAt: Date;
  updatedAt: Date;   
  theme: string;
  status: string;
  attendees?: mongoose.Schema.Types.ObjectId[];
}

// 2. Define the Mongoose schema
const eventSchema: Schema<EventDocument> = new Schema(
  {
    title: { type: String, required: true },
    start_time: { type: String, required: true },
    end_time: { type: String, required: true },
    is_public: { type: Boolean, default: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    image_url: { type: String, required: true },
    organizer_id: { type: mongoose.Schema.Types.ObjectId, required: 'User' }, 
    status: {type: String, required: true},
    attendees: [
      {
        type: mongoose.Schema.Types.ObjectId, ref: 'User' // Users collection
      }
    ]
  },
  {
    timestamps: true // adds createdAt and updatedAt
  }
);

// 3. Export the model
const EventModel = model<EventDocument>('Event', eventSchema);
export default EventModel;
