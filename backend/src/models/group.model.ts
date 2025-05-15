import mongoose, { Schema, Document, Types } from 'mongoose';

/**
 * Interface representing a Group document in MongoDB.
 */
export interface IGroup extends Document {
  eventId: Types.ObjectId;           // Reference to Event
  userIds: Types.ObjectId[];         // References to Users
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Mongoose schema for the Group collection.
 */
const GroupSchema = new Schema<IGroup>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    userIds: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

/**
 * Mongoose model for Group.
 */
const GroupModel = mongoose.model<IGroup>('Group', GroupSchema);

export default GroupModel;
