import mongoose, { Document, Schema, model, Types } from "mongoose";

// Define TypeScript interface for the document
export interface IInvitation extends Document {
  title: string;
  date?: Date;
  description: string;
  createdAt?: Date;
  senderId: Types.ObjectId;
  recieverId: Types.ObjectId;
  rsvpStatus: boolean;
  event: Types.ObjectId;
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
    required: false,
  },
  recieverId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  rsvpStatus: {
    type: Boolean,
    require: false,
  },
  event: {
    type: Schema.Types.ObjectId,
    ref: "Event",
    require: true,
  },
});

// Export the model
const Invitation = mongoose.model<IInvitation>("Invitation", invitationSchema);
export default Invitation;
