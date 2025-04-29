import mongoose, { Document, Schema } from "mongoose";

/**
 * Interface representing a discussion Message document in MongoDB.
 */
export interface Message extends Document {
  messageId: string; // Unique identifier for the Message
  discussionId: string; // ID of the discussion this Message belongs to
  parentMessageId?: string; // Optional ID of the parent Message if it's a reply to another Message
  authorId: string; // ID of the user who discussioned the Message
  content: string; // The text content of the Message
  createdAt?: Date; // Timestamp for when the Message was created (auto-generated)
  updatedAt?: Date; // Timestamp for when the Message was last updated (auto-generated)
}

/**
 * Mongoose schema definition for a Message in a discussion thread.
 */
const MessageSchema: Schema<Message> = new Schema(
  {
    messageId: { type: String, required: true, unique: true }, // e.g., UUID for the Message
    discussionId: { type: String, required: true }, // Associated discussion's ID
    parentMessageId: { type: String, required: false }, // Optional parent Message ID for nested replies
    authorId: { type: String, required: true }, // User who authored the Message
    content: { type: String, required: true }, // Main content of the Message
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

MessageSchema.methods.omitSensitiveFields = function () {
  return this.toObject();
};

// Exporting the model to be used in controllers/services
const MessageModel = mongoose.model<Message>("Message", MessageSchema);
export default MessageModel;
