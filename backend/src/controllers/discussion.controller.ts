import { Request, Response } from "express";
import catchError from "../utils/catchErrors";
import DiscussionService from "../services/discussion.service";
// import EventModel from '../models/event.model';
import { OK, CREATED } from "../constants/http";

export const getAllDiscussions = catchError(
  async (req: Request, res: Response) => {
    const discussions = await DiscussionService.getAllDiscussions();
    res.status(OK).json(discussions);
  }
);

export const getDiscussionById = catchError(
  async (req: Request, res: Response) => {
    const { id } = req.params;

    const discussions = await DiscussionService.getDiscussionById(id);
    res.status(OK).json(discussions);
  }
);

export const getDiscussionsByOrganizerId = catchError(
  async (req: Request, res: Response) => {
    const { organizerId } = req.params;

    const discussions = await DiscussionService.getDiscussionsByOrganizerId(
      organizerId
    );
    res.status(OK).json(discussions);
  }
);

export const getDiscussionsByEventId = catchError(
  async (req: Request, res: Response) => {
    const { eventId } = req.params;
    const discussions = await DiscussionService.getDiscussionsByEventId(
      eventId
    );
    res.status(OK).json(discussions);
  }
);

export const createDiscussion = catchError(
  async (req: Request, res: Response) => {
    const { title, content } = req.body;
    const event_id = req.body; // bo
    // const event_id = await EventModel.findOne({ organizer_id: req.userId });
    const organizer_id = req.userId; // comes from global Express type (thanks to express.d.ts)

    const newDiscussion = await DiscussionService.createDiscussion({
      organizer_id,
      event_id,
      title,
      content,
    });

    res.status(CREATED).json(newDiscussion);
  }
);
