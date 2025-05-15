import MessageModel from "@/models/messages.model";
import { v4 as uuidv4 } from "uuid";

/**
 * Service class for handling message-related operations.
 */
export default class MessageService {
    /**
     * Creates a new message in a discussion.
     * @param data - The message data.
     * @returns The saved message document.
     */
    static async createMessage(data: {
        discussionId: string;
        parentMessageId?: string;
        authorId: string;
        content: string;
    }) {
        const message = new MessageModel({
            ...data,
            messageId: uuidv4(),
        });
        return await message.save();
    }

    /**
     * Retrieves all messages for a given discussion, sorted by creation time.
     * @param discussionId - The ID of the discussion.
     * @returns Array of message documents.
     */
    static async getMessagesByDiscussion(discussionId: string) {
        return await MessageModel.find({ discussionId }).sort({ createdAt: 1 });
    }

    /**
     * Retrieves a message by its unique message ID.
     * @param messageId - The unique message ID.
     * @returns The message document, or null if not found.
     */
    static async getMessageById(messageId: string) {
        return await MessageModel.findOne({ messageId });
    }

    /**
     * Updates the content of a message by its ID.
     * @param messageId - The unique message ID.
     * @param content - The new content for the message.
     * @returns The updated message document, or null if not found.
     */
    static async updateMessage(messageId: string, content: string) {
        return await MessageModel.findOneAndUpdate(
            { messageId },
            { content },
            { new: true }
        );
    }

    /**
     * Deletes a message by its unique message ID.
     * @param messageId - The unique message ID.
     * @returns The deleted message document, or null if not found.
     */
    static async deleteMessage(messageId: string) {
        return await MessageModel.findOneAndDelete({ messageId });
    }
}
