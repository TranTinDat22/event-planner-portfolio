import { EventType } from '@/enums/event.enums';
import mongoose, { Document, Schema, Model, model } from 'mongoose';

/**
 * Interface representing an Event document in MongoDB.
 */
export interface IEvent extends Document {
  title: string;
  startTime: string;
  endTime: string;
  type: string;
  location: string;
  description: string;
  imageUrl?: {
    data: Buffer;
    contentType: String;
  };
  organizerId: mongoose.Types.ObjectId;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  theme?: string;
  status: string;
}

/**
 * Mongoose schema for the Event model.
 */
const EventSchema: Schema<IEvent> = new Schema<IEvent>(
  {
    title: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    date: { type: Date, required: true },
    type: { type: String, enum: Object.values(EventType), required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    // Buffered image URL and content type
    imageUrl: {
      data: Buffer,
      contentType: String,
    },
    // Organizer's ID and references to the user model
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    status: { type: String, required: true },
    theme: { type: String },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

/**
 * Event model.
 */
const Event: Model<IEvent> = model<IEvent>('Event', EventSchema);

export default Event;
export { EventSchema };
