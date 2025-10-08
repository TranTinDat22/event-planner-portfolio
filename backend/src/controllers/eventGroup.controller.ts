import { Request, Response } from 'express';
import GroupService from '@/services/group.service';
import GroupModel from '@/models/group.model';
import catchError from '@/utils/catchErrors';
import { OK, CREATED } from '@/constants/http';

/**
 * Controller to create a new group for an event.
 */
export const createGroupController = catchError(
  async (req: Request, res: Response) => {
    const { eventId, userIds } = req.body;
    const group = await GroupService.createGroup(eventId, userIds);
    res.status(CREATED).json(group);
  }
);

/**
 * Controller to add a user to an existing group.
 */
export const addUserToGroupController = catchError(
  async (req: Request, res: Response) => {
    const { eventId, userId } = req.body;
    const updatedGroup = await GroupService.addUserToGroup(eventId, userId);
    res.status(OK).json(updatedGroup);
  }
);

export const getAttendeeStatusController = catchError(
  async (req: Request, res: Response) => {
    const { userId, eventIds } = req.body;

    if (!userId || !eventIds) {
      return res.status(400).json({ error: 'userId and eventId are missing' });
    }

    const eventIdArray = (eventIds as string).split(',');

    const attendedEvents = await GroupService.getAttendeeStatus(
      userId as string,
      eventIdArray
    );

    res.status(OK).json({ attendedEvents });
  }
);

/**
 * Controller to get users by event ID.
 */
export const getUsersByEventController = catchError(
  async (req: Request, res: Response) => {
    const { eventId } = req.params;
    const group = await GroupService.getGroupByEventId(eventId);
    res.status(OK).json(group);
  }
);

/**
 * Controller to get event IDs for the current user.
 */
export const getEventsByUserController = catchError(
  async (req: Request, res: Response) => {
    const eventGroups = await GroupModel.find({
      userIds: req.userId,
    }).lean();

    const eventIds = eventGroups.map((group) => group.eventId);
    res.status(OK).json(eventIds);
  }
);

/**
 * Controller to remove a user from a group.
 */
export const removeUserFromGroupController = catchError(
  async (req: Request, res: Response) => {
    const { eventId, userId } = req.body;
    const group = await GroupService.removeUserFromGroup(eventId, userId);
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

    const result = await GroupService.getEventsForUserService(
      userId,
      page,
      limit
    );
    res.status(OK).json(result);
  }
); 

export const getAllEventsFromGroupsController = catchError(
  async (req: Request, res: Response) => {
    const { userId } = req.params;

    const result = await GroupService.getAllEventsFromGroupForUserService(
      userId,
    );
    res.status(OK).json(result);
  }
)

/**
 * Controller to get events for user from groups without pagination.
 */
export const getAllEventsForUserController = catchError(
  async (req: Request, res: Response) => {
    const { userId } = req.params;

    const result = await GroupService.getAllEventsForUserService(
      userId,
    );
    res.status(OK).json(result);
  }
);

/**
 * Controller to delete a group by event ID.
 */
export const deleteGroupController = catchError(
  async (req: Request, res: Response) => {
    const { eventId } = req.params;
    await GroupService.deleteGroup(eventId);
    res.status(OK).json({ message: 'Group deleted' });
  }
);
