import { Request, Response } from "express";
import * as groupService from "@/services/group.service";
import GroupModel from "@/models/group.model";
import catchError from "@/utils/catchErrors";
import { getEventsForUserService } from "@/services/group.service";
import { OK, CREATED } from "@/constants/http";

/**
 * Controller to create a new group for an event.
 */
export const createGroupController = catchError(
    async (req: Request, res: Response) => {
        const { event_id, user_ids } = req.body;
        const group = await groupService.createGroup(event_id, user_ids);
        res.status(CREATED).json(group);
    }
);

/**
 * Controller to add a user to an existing group.
 */
export const addUserToGroupController = catchError(
    async (req: Request, res: Response) => {
        const { event_id, user_id } = req.body;
        const updatedGroup = await groupService.addUserToGroup(
            event_id,
            user_id
        );
        res.status(OK).json(updatedGroup);
    }
);

/**
 * Controller to get users by event ID.
 */
export const getUsersByEventController = catchError(
    async (req: Request, res: Response) => {
        const { eventId } = req.params;
        const group = await groupService.getUsersByEvent(eventId);
        res.status(OK).json(group);
    }
);

/**
 * Controller to get event IDs for the current user.
 */
export const getEventsByUserController = catchError(
    async (req: Request, res: Response) => {
        const eventGroups = await GroupModel.find({
            user_ids: req.userId,
        }).lean();

        const eventIds = eventGroups.map((group) => group.event_id);
        res.status(OK).json(eventIds);
    }
);

/**
 * Controller to remove a user from a group.
 */
export const removeUserFromGroupController = catchError(
    async (req: Request, res: Response) => {
        const { event_id, user_id } = req.body;
        const group = await groupService.removeUserFromGroup(event_id, user_id);
        res.status(OK).json(group);
    }
);

/**
 * Controller to get paginated events for a user.
 */
export const getEventsForUserController = catchError(
    async (req: Request, res: Response) => {
        const { userId } = req.params;
        const page = parseInt(req.query.page as string, 10) || 1;
        const limit = parseInt(req.query.limit as string, 10) || 6;

        const result = await getEventsForUserService(userId, page, limit);
        res.status(OK).json(result);
    }
);

/**
 * Controller to delete a group by event ID.
 */
export const deleteGroupController = catchError(
    async (req: Request, res: Response) => {
        const { eventId } = req.params;
        await groupService.deleteGroup(eventId);
        res.status(OK).json({ message: "Group deleted" });
    }
);
