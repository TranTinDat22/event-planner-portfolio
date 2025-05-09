// joinRequest.model.ts
import mongoose, { Schema, Document } from "mongoose";

export interface JoinRequestDocument extends Document {
  event_id: mongoose.Types.ObjectId;
  attendee_id: mongoose.Types.ObjectId;
  status: "pending" | "accepted" | "declined";
}

const JoinRequestSchema = new Schema<JoinRequestDocument>(
  {
    event_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    attendee_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "declined"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const JoinRequestModel = mongoose.model<JoinRequestDocument>(
  "JoinRequest",
  JoinRequestSchema
);

export default JoinRequestModel;
