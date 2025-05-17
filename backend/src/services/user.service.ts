import mongoose, { Types } from "mongoose";
import UserModel from "@/models/users.model";
import EventModel from "@/models/events.model";
import appAssert from "@/utils/appAssert";
import { NOT_FOUND } from "@/constants/http";
import bcrypt from "bcryptjs";

/**
 * Interface for updatable user fields.
 */
interface UpdateUserData {
    username?: string;
    email?: string;
    password?: string;
    // Add other updatable fields here
}

/**
 * Service class for user-related operations.
 */
export default class UserService {
    /**
     * Get the current user's profile by ID.
     */
    static async getCurrentUser(userId: mongoose.Types.ObjectId) {
        return await UserModel.findById(userId).select("-avatar");
    }

    /**
     * Get a user by their ID, excluding the password field.
     */
    static async getUserById(userId: string) {
        return await UserModel.findById(userId).select("-password -avatar");
    }

    /**
     * Search users by name (case-insensitive).
     */
    static async getUserByName(name: string) {
        return await UserModel.find({
            name: new RegExp(name, "i"),
        }).select("-password -avatar");
    }

    /**
     * Find a user by username (case-insensitive, exact match).
     */
    static async findUserByUsername(username: string) {
        return await UserModel.findOne({
            username: new RegExp(`^${username}$`, "i"),
        }).select("-password -avatar");
    }

    /**
     * Create a new user.
     */
    static async createUser(userData: any) {
        const user = new UserModel(userData);
        return await user.save();
    }

    /**
     * Update a user's profile.
     */
    static async updateUser(userId: string, updateData: UpdateUserData) {
        const userObjectId = new Types.ObjectId(userId);
        return await UserModel.findByIdAndUpdate(userObjectId, updateData, {
            new: true,
            runValidators: true,
        });
    }

    /**
     * Delete a user (admin only).
     */
    static async deleteUser(userId: string) {
        const userObjectId = new Types.ObjectId(userId);
        return await UserModel.findByIdAndDelete(userObjectId);
    }

    /**
     * Check if a username already exists.
     */
    static async usernameExists(username: string) {
        return await UserModel.exists({ username });
    }

    /**
     * Check if an email already exists.
     */
    static async emailExists(email: string) {
        return await UserModel.exists({ email });
    }

    /**
     * Get all users (admin only).
     */
    static async getAllUsers() {
        return await UserModel.find({}).select("-password -avatar");
    }

    /**
     * Add a user to an event's attendees.
     */
    static async joinEvent(userId: Types.ObjectId, eventId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        appAssert(Types.ObjectId.isValid(userId), NOT_FOUND, "User not found");

        return await EventModel.findByIdAndUpdate(
            eventId,
            { $addToSet: { attendees: userId } },
            { new: true }
        );
    }

    /**
     * Remove a user from an event's attendees.
     */
    static async leaveEvent(userId: Types.ObjectId, eventId: string) {
        appAssert(
            Types.ObjectId.isValid(eventId),
            NOT_FOUND,
            "Event not found"
        );
        appAssert(Types.ObjectId.isValid(userId), NOT_FOUND, "User not found");

        return await EventModel.findByIdAndUpdate(
            eventId,
            { $pull: { attendees: userId } },
            { new: true }
        );
    }

    /**
     * Change a user's password from their profile page.
     */
    static async changePassword(
        userId: string,
        currentPassword: string,
        newPassword: string
    ) {
        const user = await UserModel.findById(userId);
        if (!user) throw new Error("User not found");

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) throw new Error("Current password is incorrect");

        user.password = newPassword;
        await user.save();

        return { message: "Password updated successfully" };
    }
}
