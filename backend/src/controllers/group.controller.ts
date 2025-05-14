import { Request, Response } from "express";
import * as groupService from "@/services/group.service";
import EventService from "@/services/events.service";
import mongoose from "mongoose";
import EventModel from "@/models/events.model";
import GroupModel from "@/models/group.model";
import catchError from "@/utils/catchErrors";
import { getEventsForUserService } from "@/services/group.service";

export const createGroupController = catchError(
    async (req: Request, res: Response) => {
        try {
            const { event_id, user_ids } = req.body;
            const group = await groupService.createGroup(event_id, user_ids);
            res.status(201).json(group);
        } catch (error) {
            res.status(500).json({ error: "Failed to create group" });
        }
    }
);

export const addUserToGroupController = catchError(
    async (req: Request, res: Response) => {
        try {
            const { event_id, user_id } = req.body;
            const updatedGroup = await groupService.addUserToGroup(
                event_id,
                user_id
            );
            res.status(200).json(updatedGroup);
        } catch (error) {
            res.status(500).json({ error: "Failed to add user to group" });
        }
    }
);

export const getUsersByEventController = catchError(
    async (req: Request, res: Response) => {
        try {
            const { eventId } = req.params;
            const group = await groupService.getUsersByEvent(eventId);
            res.status(200).json(group);
        } catch (error) {
            res.status(500).json({ error: "Failed to get users" });
        }
    }
);

export const getEventsByUsers = catchError(
    async (req: Request, res: Response) => {
        // 1. Get the groups of events based on the user"s ID
        const eventGroups = await GroupModel.find({
            user_ids: req.userId,
        }).lean();

        // 2. Get the events ID of each group
        const eventIds = eventGroups.map((group) => group.event_id);

        return res.status(200).json(eventIds); // Return eventIds as the response
    }
);

export const removeUserFromGroupController = catchError(
    async (req: Request, res: Response) => {
        try {
            const { event_id, user_id } = req.body;
            const group = await groupService.removeUserFromGroup(
                event_id,
                user_id
            );
            res.status(200).json(group);
        } catch (error) {
            res.status(500).json({ error: "Failed to remove user" });
        }
    }
);

export const getEventsForUserController = catchError(
  async (req: Request, res: Response) => {
    const { userId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 6;

    const result = await getEventsForUserService(userId, page, limit);
    res.status(200).json(result);
  }
);


export const deleteGroupController = catchError(
    async (req: Request, res: Response) => {
        try {
            const { eventId } = req.params;
            await groupService.deleteGroup(eventId);
            res.status(200).json({ message: "Group deleted" });
        } catch (error) {
            res.status(500).json({ error: "Failed to delete group" });
        }
    }
);
