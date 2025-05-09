import mongoose, { Schema, Document } from "mongoose";

export interface SettingDocument extends Document {
  maxEventsPerUser: number;
  maxInvitationsPerEvent: number;
  notificationReminderDaysBefore: number;
  notifyOnEventUpdate: boolean;
  notifyUnresponsiveInvitees: boolean;
  allowPublicEvents: boolean;
  allowPrivateEvents: boolean;
  updatedAt: Date;
}

const SettingSchema: Schema<SettingDocument> = new Schema({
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
  notificationReminderDaysBefore: {
    type: Number,
    required: true,
    default: 2, 
  },
  notifyOnEventUpdate: {
    type: Boolean,
    required: true,
    default: true,
  },
  notifyUnresponsiveInvitees: {
    type: Boolean,
    required: true,
    default: true,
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
});

export default mongoose.model<SettingDocument>("Setting", SettingSchema);
