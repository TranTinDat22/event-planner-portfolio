import { GroupModel } from "@/models/group.model";
import { Types } from "mongoose";

export const createGroup = async (event_id: string, user_ids: string[]) => {
    return GroupModel.create({
        event_id: new Types.ObjectId(event_id),
        user_ids: user_ids.map((id) => new Types.ObjectId(id)),
    });
};

export const addUserToGroup = async (event_id: string, user_id: string) => {
    return GroupModel.findOneAndUpdate(
        { event_id: new Types.ObjectId(event_id) },
        { $addToSet: { user_ids: new Types.ObjectId(user_id) } },
        { new: true }
    );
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
