import GroupModel from "@/models/group.model";
import { Types } from "mongoose";
import EventModel from "@/models/events.model";

export const createGroup = async (event_id: string, user_ids: string[]) => {
  return GroupModel.create({
    event_id: new Types.ObjectId(event_id),
    user_ids: user_ids.map((id) => new Types.ObjectId(id)),
  });
};

export const addUserToGroup = async (event_id: string, user_id: string) => {
    console.log("Adding user to group with event_id:", event_id, "user_id:", user_id); // Log the received values
    const updatedGroup = await GroupModel.findOneAndUpdate(
        { event_id: new Types.ObjectId(event_id) },
        { $addToSet: { user_ids: new Types.ObjectId(user_id) } },
        { new: true }
    );
    console.log("Updated Group:", updatedGroup); // Log the updated group after operation
    return updatedGroup;
};

export const getUsersByEvent = async (event_id: string) => {
  return GroupModel.findOne({ event_id: new Types.ObjectId(event_id) })
    .populate('user_ids', '-password') // không lấy password
    .lean();
};

export const removeUserFromGroup = async (
  event_id: string,
  user_id: string
) => {
  return GroupModel.findOneAndUpdate(
    { event_id: new Types.ObjectId(event_id) },
    { $pull: { user_ids: new Types.ObjectId(user_id) } },
    { new: true }
  );
};

export const deleteGroup = async (event_id: string) => {
    return GroupModel.findOneAndDelete({
        event_id: new Types.ObjectId(event_id),
    });
}; 

export const findGroupsByUserId = async (userId: string) => {
    // This assumes `user_ids` is an array field in your group schema
    return await GroupModel.find({ user_ids: userId });
  };
 
export const getEventsForUserService = async (
  userId: string,
  page: number = 1,
  limit: number = 6
) => {
  if (!Types.ObjectId.isValid(userId)) {
    throw new Error("Invalid user ID");
  }

  const skip = (page - 1) * limit;
  const userObjectId = new Types.ObjectId(userId);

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

  return {
    events,
    total,
    currentPage: page,
    totalPages: Math.ceil(total / limit),
  };
};
