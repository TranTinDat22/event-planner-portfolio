import MessageReadModel from "@/models/messagesRead.model";

class MessageRead {
    public async markAsRead(
        postId: string,
        messageId: string | null,
        userId: string
    ) {
        const messageRead = new MessageReadModel({ postId, messageId, userId });
        return await messageRead.save();
    }

    public async checkRead(
        postId: string,
        messageId: string | undefined,
        userId: string
    ) {
        const read = await MessageReadModel.findOne({
            postId,
            messageId,
            userId,
        });
        return read !== null;
    }

    public async toggleReadStatus(
        postId: string,
        messageId: string | null,
        userId: string
    ) {
        const message = await MessageReadModel.findOne({
            postId,
            messageId,
            userId,
        });

        if (message) {
            await message.deleteOne();
            return { status: "unread" };
        } else {
            const read = new MessageReadModel({ postId, messageId, userId });
            await read.save();
            return { status: "read" };
        }
    }
}

export default new MessageRead();
