import mongoose, { Document, Schema } from 'mongoose';

/**
 * Interface representing a Message document in MongoDB.
 */
export interface IMessage extends Document {
  messageId: string; // Unique identifier for the message
  discussionId: string; // ID of the discussion this message belongs to
  parentMessageId?: string; // Optional ID of the parent message (for replies)
  authorId: string; // ID of the user who authored the message
  content: string; // The text content of the message
  createdAt?: Date; // Timestamp when the message was created (auto-generated)
  updatedAt?: Date; // Timestamp when the message was last updated (auto-generated)
}

/**
 * Mongoose schema definition for a message in a discussion thread.
 */
const MessageSchema: Schema<IMessage> = new Schema(
  {
    messageId: { type: String, required: true },
    discussionId: { type: String, required: true },
    parentMessageId: { type: String, required: false },
    authorId: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

/**
 * Instance method to omit sensitive fields from the returned object.
 * Extend this method if you need to exclude fields before sending to clients.
 */
MessageSchema.methods.omitSensitiveFields = function () {
  // Currently returns the full object; customize as needed.
  return this.toObject();
};

/**
 * MessageModel - Mongoose model for messages.
 */
const MessageModel = mongoose.model<IMessage>('Message', MessageSchema);

export default MessageModel;
