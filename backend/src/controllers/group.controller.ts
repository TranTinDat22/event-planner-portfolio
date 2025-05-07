import { Request, Response } from "express";
import * as groupService from "@/services/group.service";

export const createGroupController = async (req: Request, res: Response) => {
    try {
        const { event_id, user_ids } = req.body;
        const group = await groupService.createGroup(event_id, user_ids);
        res.status(201).json(group);
    } catch (error) {
        res.status(500).json({ error: "Failed to create group" });
    }
};

export const addUserToGroupController = async (req: Request, res: Response) => {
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
};

export const getUsersByEventController = async (
    req: Request,
    res: Response
) => {
    try {
        const { eventId } = req.params;
        const group = await groupService.getUsersByEvent(eventId);
        res.status(200).json(group);
    } catch (error) {
        res.status(500).json({ error: "Failed to get users" });
    }
};

export const removeUserFromGroupController = async (
    req: Request,
    res: Response
) => {
    try {
        const { event_id, user_id } = req.body;
        const group = await groupService.removeUserFromGroup(event_id, user_id);
        res.status(200).json(group);
    } catch (error) {
        res.status(500).json({ error: "Failed to remove user" });
    }
};

export const deleteGroupController = async (req: Request, res: Response) => {
    try {
        const { eventId } = req.params;
        await groupService.deleteGroup(eventId);
        res.status(200).json({ message: "Group deleted" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete group" });
    }
};
