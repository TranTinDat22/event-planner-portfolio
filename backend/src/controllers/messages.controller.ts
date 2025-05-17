import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import messagesService from "@/services/messages.service";
import { OK, CREATED, NOT_FOUND, BAD_REQUEST } from "@/constants/http";

/**
 * Create a new message.
 */
export const createMessage = catchError(async (req: Request, res: Response) => {
    const message = await messagesService.createMessage(req.body);
    res.status(CREATED).json(message);
});

/**
 * Get all messages for a specific discussion.
 */
export const getMessages = catchError(async (req: Request, res: Response) => {
    const { discussionId } = req.params;
    // You could add validation for discussionId here
    const messages = await messagesService.getMessagesByDiscussion(
        discussionId
    );
    res.status(OK).json(messages);
});

/**
 * Delete a message by its ID.
 */
export const deleteMessage = catchError(async (req: Request, res: Response) => {
    const { messageId } = req.params;
    const deleted = await messagesService.deleteMessage(messageId);
    if (!deleted) {
        res.status(NOT_FOUND).json({ error: "Message not found" });
        return;
    }
    res.status(OK).json({ message: "Message deleted" });
});

/**
 * Update a message's content by its ID.
 */
export const updateMessage = catchError(async (req: Request, res: Response) => {
    const { messageId } = req.params;
    const { content } = req.body;
    if (!content) {
        res.status(BAD_REQUEST).json({
            error: "Content is required to update message",
        });
        return;
    }
    const updatedMessage = await messagesService.updateMessage(
        messageId,
        content
    );
    if (!updatedMessage) {
        res.status(NOT_FOUND).json({ error: "Message not found" });
        return;
    }
    res.status(OK).json(updatedMessage);
});
