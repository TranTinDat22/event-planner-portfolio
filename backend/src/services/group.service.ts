import { GroupModel } from "@/models/group.model";
import { Types } from "mongoose";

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
        .populate("user_ids", "-password") // không lấy password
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
