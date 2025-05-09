import { Request, Response } from 'express';
import catchError from '@/utils/catchErrors';
import MessageModel, { Message } from '@/models/messages.model';
import { NOT_FOUND, OK } from '@/constants/http';
import appAssert from '@/utils/appAssert';
import messagesService from '@/services/messages.service';

export const createMessage = catchError(async (req: Request, res: Response) => {
  try {
    const message = await messagesService.createMessage(req.body);
    res.status(201).json(message);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export const getMessages = catchError(async (req: Request, res: Response) => {
  try {
    const { discussionId } = req.params;
    const messages = await messagesService.getMessagesByDiscussion(
      discussionId
    );
    res.status(200).json(messages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export const deleteMessage = catchError(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { messageId } = req.params;
      const deleted = await messagesService.deleteMessage(messageId);
      if (!deleted) {
        res.status(404).json({ error: 'Message not found' });
        return;
      }
      res.status(200).json({ message: 'Message deleted' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
);

export const updateMessage = catchError(
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { messageId } = req.params;
      const { content } = req.body;
      const updated = await messagesService.updateMessage(messageId, content);
      if (!updated) {
        res.status(404).json({ error: 'Message not found' });
        return;
      }

      res.status(200).json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
);
