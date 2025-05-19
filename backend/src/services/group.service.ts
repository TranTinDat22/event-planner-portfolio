import GroupModel from '@/models/group.model';
import EventModel from '@/models/events.model';
import { Types } from 'mongoose';
import { EventType } from '@/enums/event.enums';

/**
 * Service class for managing groups and related operations.
 */
export default class GroupService {
  /**
   * Creates a new group for a given event with specified user IDs.
   * @param eventId - The ID of the event.
   * @param userIds - Array of user IDs to add to the group.
   */
  static async createGroup(eventId: string, userIds: string[]) {
    return GroupModel.create({
      eventId: new Types.ObjectId(eventId),
      userIds: userIds.map((id) => new Types.ObjectId(id)),
    });
  }

  /**
   * Adds a user to a group associated with a specific event.
   * @param eventId - The ID of the event.
   * @param userId - The ID of the user to add.
   */
  static async addUserToGroup(eventId: string, userId: string) {
    console.log(
      'Adding user to group with eventId:',
      eventId,
      'userId:',
      userId
    );
    const updatedGroup = await GroupModel.findOneAndUpdate(
      { eventId: new Types.ObjectId(eventId) },
      { $addToSet: { userIds: new Types.ObjectId(userId) } },
      { new: true }
    );
    console.log('Updated Group:', updatedGroup);
    return updatedGroup;
  }

  /**
   * Get attendee status for a user based on event IDs.
   * @param userId - The ID of the user.
   * @param eventIdArray - Array of event IDs.
   */
  static async getAttendeeStatus(userId: string, eventIdArray: string[]) {
    const groups = await GroupModel.find({
      userIds: new Types.ObjectId(userId),
      eventId: { $in: eventIdArray.map((id) => new Types.ObjectId(id)) },
    }).select('eventId');

    return groups.map((group) => group.eventId.toString());
  }

  /**
   * Retrieves a group by its associated event ID.
   * @param eventId - The ID of the event.
   */
  static async getGroupByEventId(eventId: string) {
    return GroupModel.findOne({ eventId: new Types.ObjectId(eventId) })
      .populate('userIds', '-password') // Exclude password field
      .lean();
  }

  /**
   * Removes a user from a group associated with a specific event.
   * @param eventId - The ID of the event.
   * @param userId - The ID of the user to remove.
   */
  static async removeUserFromGroup(eventId: string, userId: string) {
    return GroupModel.findOneAndUpdate(
      { eventId: new Types.ObjectId(eventId) },
      { $pull: { userIds: new Types.ObjectId(userId) } },
      { new: true }
    );
  }

  /**
   * Finds all groups that a user is a member of.
   * @param userId - The ID of the user.
   */
  static async findGroupsByUserId(userId: string) {
    return GroupModel.find({ userIds: new Types.ObjectId(userId) });
  }

  /**
   * Retrieves paginated events for a user, including public events,
   * private events organized by the user, and private events the user is a member of.
   * @param userId - The ID of the user.
   * @param page - The page number for pagination.
   * @param limit - The number of events per page.
   */
  static async getEventsForUserService(
    userId: string,
    page: number = 1,
    limit: number = 6
  ) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new Error('Invalid user ID');
    }

    const skip = (page - 1) * limit;
    const userObjectId = new Types.ObjectId(userId);

    // Find all groups the user is a member of
    const groups = await GroupModel.find({ userIds: userObjectId });
    const eventIdsFromGroups = groups.map((group) => group.eventId);

    // Build filter for events
    const eventFilter = {
      $or: [
        { type: EventType.PUBLIC },
        { type: EventType.PRIVATE, organizerId: userObjectId },
        { type: EventType.PRIVATE, _id: { $in: eventIdsFromGroups } },
      ],
    };

    // Fetch events and total count in parallel
    const [events, total] = await Promise.all([
      EventModel.find(eventFilter).sort({ date: -1 }).skip(skip).limit(limit),
      EventModel.countDocuments(eventFilter),
    ]);

    return {
      events,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Retrieves paginated events for a user, including public events,
   * private events organized by the user, and private events the user is a member of.
   * @param userId - The ID of the user.
   */
  static async getAllEventsForUserService(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new Error('Invalid user ID');
    }

    const userObjectId = new Types.ObjectId(userId);

    // Find all groups the user is a member of
    const groups = await GroupModel.find({ userIds: userObjectId });
    const eventIdsFromGroups = groups.map((group) => group.eventId);

    // Fetch events and total count in parallel
    const events = await EventModel.find({
      _id: { $in: eventIdsFromGroups.map((id) => new Types.ObjectId(id)) },
    });

    return {
      events,
    };
  }

  static async getAllEventsFromGroupForUserService(userId: string) {
    if (!Types.ObjectId.isValid(userId)) {
      throw new Error('Invalid user ID');
    }

    const userObjectId = new Types.ObjectId(userId);

    // Find all groups the user is a member of
    const groups = await GroupModel.find({ userIds: userObjectId });
    const eventIdsFromGroups = groups.map((group) => group.eventId);

    // Build filter for events
    const eventFilter = {
      $or: [
        { type: EventType.PUBLIC },
        { type: EventType.PRIVATE, organizerId: userObjectId },
        { type: EventType.PRIVATE, _id: { $in: eventIdsFromGroups } },
      ],
    };

    // Fetch events and total count in parallel
    const [events] = await Promise.all([
      EventModel.find(eventFilter).sort({ date: -1 }),
      EventModel.countDocuments(eventFilter),
    ]);

    return {
      events,
    };
  }

  /**
   * Deletes a group associated with a specific event.
   * @param eventId - The ID of the event.
   */
  static async deleteGroup(eventId: string) {
    return GroupModel.findOneAndDelete({
      eventId: new Types.ObjectId(eventId),
    });
  }
}
