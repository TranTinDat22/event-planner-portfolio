import mongoose, { Document, Schema, model, Types } from "mongoose";

// Define TypeScript interface for the document
export interface IInvitation extends Document {
  title: string;
  date?: Date;
  description: string;
  createdAt?: Date;
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  rsvpStatus: String;
  event: Types.ObjectId;
  expiresAt: Date;
}

// Define Mongoose schema
const invitationSchema: Schema<IInvitation> = new Schema({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  senderId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  receiverId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  rsvpStatus: {
    type: String,
    required: false,
    default: "pending"
  },
  event: {
    type: Schema.Types.ObjectId,
    ref: "Event",
    required: false,
  },
  expiresAt: {
    type: Date,
    required: false,
    default: (): Date => {
      const now = new Date();
      now.setDate(now.getDate() + 7); // 7 days from now
      return now;
    },
    index: { expires: 0 }, // TTL index
  },
});

// Export the model
const Invitation = mongoose.model<IInvitation>("Invitation", invitationSchema);
export default Invitation;
