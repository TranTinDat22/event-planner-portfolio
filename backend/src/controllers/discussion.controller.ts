import { Request, Response } from "express";
import catchError from "@/utils/catchErrors";
import DiscussionService from "@/services/discussion.service";
import { OK, CREATED } from "@/constants/http";

/**
 * Get all discussions.
 */
export const getAllDiscussions = catchError(
    async (req: Request, res: Response) => {
        const discussions = await DiscussionService.getAllDiscussions();
        res.status(OK).json(discussions);
    }
);

/**
 * Get a discussion by its ID.
 */
export const getDiscussionById = catchError(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const discussion = await DiscussionService.getDiscussionById(id);
        res.status(OK).json(discussion);
    }
);

/**
 * Get discussions by organizer ID.
 */
export const getDiscussionsByOrganizerId = catchError(
    async (req: Request, res: Response) => {
        const { organizerId } = req.params;
        const discussions = await DiscussionService.getDiscussionsByOrganizerId(organizerId);
        res.status(OK).json(discussions);
    }
);

/**
 * Get discussions by event ID.
 */
export const getDiscussionsByEventId = catchError(
    async (req: Request, res: Response) => {
        const { eventId } = req.params;
        const discussions = await DiscussionService.getDiscussionsByEventId(eventId);
        res.status(OK).json(discussions);
    }
);

/**
 * Create a new discussion.
 */
export const createDiscussion = catchError(
    async (req: Request, res: Response) => {
        const { title, event_id, content } = req.body;
        const organizer_id = req.userId; // Provided by custom Express type

        // Optionally, validate event existence here if needed
        // const event = await EventModel.findOne({ organizer_id });
        // if (!event) {
        //     return res.status(NOT_FOUND).json({ error: 'Event not found' });
        // }

        const newDiscussion = await DiscussionService.createDiscussion({
            organizer_id,
            event_id,
            title,
            content,
        });

        res.status(CREATED).json(newDiscussion);
    }
);

/**
 * Update an existing discussion.
 */
export const updateDiscussion = catchError(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const updatedDiscussion = await DiscussionService.updateDiscussion(
            id,
            req.body
        );
        res.status(OK).json(updatedDiscussion);
    }
);
