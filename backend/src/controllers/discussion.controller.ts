import { Request, Response, NextFunction } from "express";
import catchError from "../utils/catchErrors";
import mongoose from "mongoose";
import DiscussionModel, { Discussion } from "../models/discussion.model";
import UserModel, { userModel } from "../models/users.model";
// import EventModel, { eventModel } from '../models/event.model';
import { NOT_FOUND, OK } from "../constants/http";
import appAssert from "../utils/appAssert";

export const createDiscussion = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, content } = req.body;
    const event_id = req.params.eventId;
    const organizer_id = req.userId; // comes from global Express type (thanks to express.d.ts)

    // const event = await EventModel.findById(event_id);
    // if(!event) return res.status(404).json({message: "Event not found"});

    const organizer = await UserModel.findById(organizer_id);
    if (!organizer) res.status(404).json({ message: "User not found" });

    if (!title) {
      res.status(400).json({ error: "Discussion Post must have title!" });
    }

    const newDiscussion = new DiscussionModel({
      event: event_id,
      organizer: organizer_id,
      title,
      content,
    });

    await newDiscussion.save();
    res.status(201).json(newDiscussion);
  } catch (err: any) {
    res.status(500).json({ error: "Internal server error" });
    console.log("Error in createDiscussion controller: ", err);
  }
};

/* Admin role */
export const getAllDiscussions = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    //createdAt: -1: means sort the latest discussion first
    const discussions = await DiscussionModel.find().sort({ createdAt: -1 }).populate({
        path: "user",
        select: "-password"
    });

    if (discussions.length === 0) {
      res.status(200).json([]);
    }

    res.status(200).json(discussions);
  } catch (error) {
    console.log("Error in getAllDiscussions controller: ", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
