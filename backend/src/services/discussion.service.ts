import { Types } from "mongoose";
import DiscussionModel from "@/models/discussion.model";
import UserModel from "@/models/users.model";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND, BAD_REQUEST } from "@/constants/http";

interface CreateDiscussionData {
    organizer_id: Types.ObjectId;
    event_id: Types.ObjectId;
    title: string;
    content?: string;
}

interface UpdateDiscussionData {
    title?: string;
    content?: string;
}

export default class DiscussionService {
    // Get all discussions
    static async getAllDiscussions() {
        const discussions = await DiscussionModel.find()
            .sort({ createdAt: -1 })
            .populate({
                path: "organizer_id",
                select: "-password",
            });

        appAssert(discussions.length > 0, NOT_FOUND, "No discussions found");

        return discussions;
    }

    // Get discussion by ID
    static async getDiscussionById(id: string) {
        const discussion = await DiscussionModel.findById(id).populate({
            path: "organizer_id",
            select: "-password",
        });

        appAssert(discussion, NOT_FOUND, "Discussion not found");

        return discussion;
    }

    // Get discussions by organizerID
    static async getDiscussionsByOrganizerId(organizerId: string) {
        const discussions = await DiscussionModel.find({
            organizer_id: organizerId,
        })
            .sort({ createdAt: -1 })
            .populate({
                path: "organizer_id",
                select: "-password",
            });

        appAssert(
            discussions.length > 0,
            NOT_FOUND,
            "No discussions found for organizer"
        );

        return discussions;
    }

    // Get discussion by eventID
    static async getDiscussionsByEventId(eventId: string) {
        const discussions = await DiscussionModel.find({ event_id: eventId })
            .sort({ createdAt: -1 })
            .populate({
                path: "organizer_id",
                select: "-password",
            });

        appAssert(
            discussions.length > 0,
            NOT_FOUND,
            "No discussions found for event"
        );

        return discussions;
    }

    // Create new discussion
    static async createDiscussion(data: CreateDiscussionData) {
        appAssert(
            Types.ObjectId.isValid(data.organizer_id),
            BAD_REQUEST,
            "Invalid organizer ID"
        );

        appAssert(
            Types.ObjectId.isValid(data.event_id),
            BAD_REQUEST,
            "Invalid event ID"
        );

        const organizer = await UserModel.findById(data.organizer_id);
        appAssert(organizer, NOT_FOUND, "User not found");

        const event = await EventModel.findById(data.event_id);
        appAssert(event, NOT_FOUND, "Event not found");

        appAssert(data.title, BAD_REQUEST, "Discussion must have a title");

        const newDiscussion = await DiscussionModel.create({
            organizer_id: data.organizer_id,
            event_id: data.event_id,
            title: data.title,
            content: data.content,
        });

        return newDiscussion;
    }

    // Update discussion
    static async updateDiscussion(
        discussionId: string,
        updateData: UpdateDiscussionData
    ) {
        appAssert(
            Types.ObjectId.isValid(discussionId),
            BAD_REQUEST,
            "Invalid discussion ID"
        );

        const newDiscussion = await DiscussionModel.findByIdAndUpdate(
            discussionId,
            updateData,
            { new: true }
        );

        appAssert(newDiscussion, NOT_FOUND, "Discussion not found");

        return newDiscussion;
    }
}
