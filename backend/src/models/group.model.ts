import mongoose, { Schema, Document } from 'mongoose';

export interface GroupDocument extends Document {
  event_id: mongoose.Schema.Types.ObjectId; // Reference to Event
  user_ids: mongoose.Schema.Types.ObjectId[]; // References to Users
  createdAt: Date;
  updatedAt: Date;
}

const GroupSchema = new Schema<GroupDocument>(
  {
    event_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    user_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
  },
  {
    timestamps: true, // Tự động thêm createdAt, updatedAt
  }
);

const GroupModel = mongoose.model<GroupDocument>('Group', GroupSchema);
export default GroupModel;
