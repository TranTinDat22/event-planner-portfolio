import { Request, Response } from 'express';
import catchError from '@/utils/catchErrors';
import DiscussionService from '@/services/discussion.service';
import EventModel from '@/models/events.model';
import { OK, CREATED, NOT_FOUND } from '@/constants/http';
import { Types } from 'mongoose';

// Get all discussions
export const getAllDiscussions = catchError(
  async (req: Request, res: Response) => {
    const discussions = await DiscussionService.getAllDiscussions();
    res.status(OK).json(discussions);
  }
);

// Get discussion by id
export const getDiscussionById = catchError(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const discussions = await DiscussionService.getDiscussionById(id);
    res.status(OK).json(discussions);
  }
);

// Get discussions by organizerId
export const getDiscussionsByOrganizerId = catchError(
  async (req: Request, res: Response) => {
    const { organizerId } = req.params;

    const discussions = await DiscussionService.getDiscussionsByOrganizerId(
      organizerId
    );
    res.status(OK).json(discussions);
  }
);

// Get discussions by eventId
export const getDiscussionsByEventId = catchError(
  async (req: Request, res: Response) => {
    const { eventId } = req.params;
    const discussions = await DiscussionService.getDiscussionsByEventId(
      eventId
    );
    res.status(OK).json(discussions);
  }
);

// Create new discussion
export const createDiscussion = catchError(
  async (req: Request, res: Response) => {
    console.log(req.userId, req.sessionId); // Print user and session IDs for debugging
    const { title, event_id, content } = req.body;
    const organizer_id = req.userId; // comes from global Express type (thanks to express.d.ts)

    // const event = await EventModel.findOne({ organizer_id });
    // if (!event) {
    //   return res.status(NOT_FOUND).json({ error: "Event not found" });
    // }
    // const event_id = event._id as Types.ObjectId;

    console.log(req.userId);
    console.log(organizer_id, event_id, title, content);
    const newDiscussion = await DiscussionService.createDiscussion({
      organizer_id,
      event_id,
      title,
      content,
    });

    res.status(CREATED).json(newDiscussion);
  }
);

// Update discussion
export const updateDiscussion = catchError(
  async (req: Request, res: Response) => {
    const newDiscussion = await DiscussionService.updateDiscussion(
      req.params.id,
      req.body
    );
    res.status(OK).json(newDiscussion);
  }
);
