import mongoose, { Schema, Document } from 'mongoose';

export interface SettingDocument extends Document {
  maxEventsPerUser: number;
  maxInvitationsPerEvent: number;
  disabledAccounts: string[];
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
  disabledAccounts: {
    type: [String], // store user IDs as strings
    default: [],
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

// ✅ Prevent OverwriteModelError
const SettingModel =
  mongoose.models.Setting || mongoose.model<SettingDocument>('Setting', SettingSchema);

export default SettingModel;