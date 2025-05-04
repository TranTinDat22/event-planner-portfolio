import mongoose, { Schema, Document } from "mongoose";

export interface MessageRead extends Document {
  postId: string;
  messageId: string | null; 
  userId: string;
  readAt: Date;
}

const MessageReadSchema: Schema<MessageRead> = new Schema({
  postId: { type: String, required: true },
  messageId: { type: String, default: null },
  userId: { type: String, required: true },
  readAt: { type: Date, default: Date.now },
});

MessageReadSchema.methods.omitSensitiveFields = function () {
  return this.toObject();
};

const MessageReadModel = mongoose.model<MessageRead>(
  "MessageRead",
  MessageReadSchema
);

export default MessageReadModel;
