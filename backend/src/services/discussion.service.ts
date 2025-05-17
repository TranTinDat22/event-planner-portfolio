import { ObjectId, Types } from 'mongoose';
import DiscussionModel from '@/models/discussion.model';
import UserModel from '@/models/users.model';
import EventModel from '@/models/events.model';
import appAssert from '@/utils/appAssert';
import { NOT_FOUND, BAD_REQUEST } from '@/constants/http';

/**
 * Data required to create a new discussion.
 */
interface CreateDiscussionData {
  organizerId: Types.ObjectId;
  eventId: Types.ObjectId;
  title: string;
  content?: string;
}

/**
 * Data allowed for updating a discussion.
 */
interface UpdateDiscussionData {
  title?: string;
  content?: string;
}

/**
 * Service class for handling discussion-related operations.
 */
export default class DiscussionService {
  /**
   * Retrieve all discussions, sorted by creation date (descending).
   */
  static async getAllDiscussions() {
    const discussions = await DiscussionModel.find()
      .sort({ createdAt: -1 })
      .populate({
        path: "organizerId",
        select: "-password",
      });

    appAssert(discussions.length > 0, NOT_FOUND, "No discussions found");
    return discussions;
  }

  /**
   * Retrieve a discussion by its ID.
   * @param id Discussion ID
   */
  static async getDiscussionById(id: string) {
    const discussion = await DiscussionModel.findById(id).populate({
      path: "organizerId",
      select: "-password",
    });

    appAssert(discussion, NOT_FOUND, "Discussion not found");
    return discussion;
  }

  /**
   * Retrieve all discussions created by a specific organizer.
   * @param organizerId Organizer's user ID
   */
  static async getDiscussionsByOrganizerId(organizerId: string) {
    const discussions = await DiscussionModel.find({
      organizerId: organizerId,
    })
      .sort({ createdAt: -1 })
      .populate({
        path: "organizerId",
        select: "-password",
      });

    appAssert(
      discussions.length > 0,
      NOT_FOUND,
      "No discussions found for organizer"
    );
    return discussions;
  }

  /**
   * Retrieve all discussions for a specific event.
   * @param eventId Event ID
   */
  static async getDiscussionsByEventId(eventId: string) {
    const discussions = await DiscussionModel.find({ eventId: eventId })
      .sort({ createdAt: -1 })
      .populate({
        path: "organizerId",
        select: "-password",
      });

    appAssert(
      discussions.length > 0,
      NOT_FOUND,
      "No discussions found for event"
    );
    return discussions;
  }

  /**
   * Create a new discussion.
   * @param data Data for the new discussion
   */
  static async createDiscussion(data: CreateDiscussionData) {
    appAssert(
      Types.ObjectId.isValid(data.organizerId),
      BAD_REQUEST,
      "Invalid organizer ID"
    );
    appAssert(
      Types.ObjectId.isValid(data.eventId),
      BAD_REQUEST,
      "Invalid event ID"
    );

    const organizer = await UserModel.findById(data.organizerId);
    appAssert(organizer, NOT_FOUND, "User not found");

    const event = await EventModel.findById(data.eventId);
    appAssert(event, NOT_FOUND, "Event not found");

    appAssert(data.title, BAD_REQUEST, "Discussion must have a title");

    const newDiscussion = await DiscussionModel.create({
      organizerId: data.organizerId,
      eventId: data.eventId,
      title: data.title,
      content: data.content,
    });

    return newDiscussion;
  }

  /**
   * Update an existing discussion.
   * @param discussionId Discussion ID
   * @param updateData Data to update
   */
  static async updateDiscussion(
    eventId: string,
    updateData: UpdateDiscussionData
  ) {
    appAssert(
      Types.ObjectId.isValid(eventId),
      BAD_REQUEST,
      "Invalid discussion ID"
    );

    const updatedDiscussion = await DiscussionModel.findOneAndUpdate(
      {eventId: new Types.ObjectId(eventId)},
      updateData,
      { new: true }
    );

    appAssert(updatedDiscussion, NOT_FOUND, "Discussion not found");
    return updatedDiscussion;
  }
}
