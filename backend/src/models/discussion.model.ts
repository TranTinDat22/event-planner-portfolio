import mongoose, { Document, Schema } from 'mongoose';

export interface Discussion extends Document {
  title: string; // Title of the discussion
  content?: string; // Optional: brief description of the topic
  event_id: mongoose.Schema.Types.ObjectId; // Associated event (if this is tied to a specific event)
  organizer_id: mongoose.Schema.Types.ObjectId; // ID of the user who started the discussion
  attendees?: mongoose.Schema.Types.ObjectId[];
  created_at?: Date; // Timestamp of when the discussion was created
  updated_at?: Date; // Timestamp for last activity
  is_locked: boolean; // Optional: whether new messages can be added
}

const discussionSchema: Schema = new Schema<Discussion>(
  {
    organizer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    event_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
    },
    attendees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Users collection
      },
    ],
  },
  {
    timestamps: true,
  }
);

// 3. Model export
const DiscussionModel = mongoose.model<Discussion>(
  'Discussion',
  discussionSchema
);
export default DiscussionModel;
