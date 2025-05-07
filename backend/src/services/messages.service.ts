import MessageModel from "@/models/messages.model";
import { v4 as uuidv4 } from "uuid";
class MessageService {
    async createMessage(data: {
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

    async getMessagesByDiscussion(discussionId: string) {
        return await MessageModel.find({ discussionId }).sort({ createdAt: 1 });
    }

    async getMessageById(messageId: string) {
        return await MessageModel.findOne({ messageId });
    }

    async updateMessage(messageId: string, content: string) {
        return await MessageModel.findOneAndUpdate({
            messageId,
            content,
            new: true,
        });
    }

    async deleteMessage(messageId: string) {
        return await MessageModel.findOneAndDelete({ messageId });
    }
}

export default new MessageService();

// export interface Message extends Document {
//     messageId: string;          // Unique identifier for the Message
//     postId: string;              // ID of the post this Message belongs to
//     parentMessageId?: string;   // Optional ID of the parent Message if it's a reply to another Message
//     authorId: string;            // ID of the user who posted the Message
//     content: string;             // The text content of the Message
//     createdAt?: Date;            // Timestamp for when the Message was created (auto-generated)
//     updatedAt?: Date;            // Timestamp for when the Message was last updated (auto-generated)
// }
