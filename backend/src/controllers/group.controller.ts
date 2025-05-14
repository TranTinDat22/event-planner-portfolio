import { Request, Response } from "express";
import * as groupService from "@/services/group.service";
import EventService from "@/services/events.service";
import mongoose from "mongoose";
import EventModel from "@/models/events.model";
import GroupModel from "@/models/group.model";
import catchError from "@/utils/catchErrors";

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

// export const getEventsForUserController = async (req: Request, res: Response) => {
//     try {
//         const { userId } = req.params;

//         const groups = await groupService.findGroupsByUserId(userId);
//         const eventIds = groups.map(group => group.event_id.toString());

//         const events = await EventService.getEventsByIds(eventIds);

//         res.status(200).json(events);
//     } catch (error) {
//         res.status(500).json({ error: "Failed to get events for user" });
//     }
// }; 

// controllers/event.controller.ts
export const getEventsForUserController = catchError(
  async (req: Request, res: Response) => {
    const { userId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 6;
    const skip = (page - 1) * limit;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);

    const groups = await GroupModel.find({ user_ids: userObjectId });
    const eventIdsFromGroups = groups.map((group) => group.event_id);

    const eventFilter = {
      $or: [
        { type: "Public" },
        { type: "Private", organizer_id: userObjectId },
        { type: "Private", _id: { $in: eventIdsFromGroups } },
      ],
    };

    const [events, total] = await Promise.all([
      EventModel.find(eventFilter).sort({ date: -1 }).skip(skip).limit(limit),
      EventModel.countDocuments(eventFilter),
    ]);

    await EventService.updateEventStatusBasedOnDate(); // optional async status update

    res.status(200).json({
      events,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    });
  }
);


/*export const getEventsForUserController = catchError(
    async (req: Request, res: Response) => {
        const { userId } = req.params;
        console.log(userId);
        

        try {
            console.log("Received request for userId:", userId);

            if (!mongoose.Types.ObjectId.isValid(userId)) {
                console.log("Invalid user ID format");
                return res.status(400).json({ message: "Invalid user ID" });
            }

            const userObjectId = new mongoose.Types.ObjectId(userId);

            const groups = await GroupModel.find({ user_ids: userObjectId });
            console.log("Groups found:", groups);

            const eventIdsFromGroups = groups.map((group) => group.event_id);
            console.log("Event IDs from groups:", eventIdsFromGroups);

            const events = await EventModel.find({
                $or: [
                    { type: "Public" },
                    { type: "Private", organizer_id: userObjectId },
                    { type: "Private", _id: { $in: eventIdsFromGroups } },
                ],
            }).sort({ date: -1 });

            const updatedEvents =
                await EventService.updateEventStatusBasedOnDate();

            console.log("Events found:", events);

            res.status(200).json(events);
        } catch (error: any) {
            console.error("Error fetching events for user:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
);*/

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
