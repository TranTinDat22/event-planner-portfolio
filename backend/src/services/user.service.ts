import mongoose, { Types } from 'mongoose';
import UserModel from '../models/users.model';
import EventModel from '../models/events.model';
import appAssert from '../utils/appAssert';
import { NOT_FOUND } from '../constants/http'; 
import bcrypt from "bcrypt";

interface UpdateUserData {
    username?: string;
    email?: string;
    password?: string;
    // Add other updatable fields here
}

export default class UserService {
    // Get current user profile
    static async getCurrentUser(userId: mongoose.Types.ObjectId) {
        return await UserModel.findById(userId);
    }

    // Get user by ID
    static async getUserById(userId: string) {
        const user = await UserModel.findById(userId);
        return await UserModel.findById(user);
    }

    // Search users by name (case-insensitive)
    static async getUserByName(name: string) {
        return await UserModel.find({
            name: new RegExp(name, "i"),
        });
    } 

    static async findUserByUsername(username: string) {
        return await UserModel.findOne({
          username: new RegExp(`^${username}$`, "i"),
        });
      }


    static async createUser(userData: any) {
        const user = new UserModel(userData);
        return await user.save();
    }

    // Update user profile
    static async updateUser(userId: string, updateData: UpdateUserData) {
        const user = new Types.ObjectId(userId);

        return await UserModel.findByIdAndUpdate(user, updateData, {
            new: true,
            runValidators: true,
        });
    }

    // Delete user (admin only)
    static async deleteUser(userId: string) {
        const user = new Types.ObjectId(userId);
        return await UserModel.findByIdAndDelete(user);
    }

    // Additional useful methods could include:

    // Check if username exists
    static async usernameExists(username: string) {
        return await UserModel.exists({ username });
    }

    // Check if email exists
    static async emailExists(email: string) {
        return await UserModel.exists({ email });
    }

    // Get all users (for admin)
    static async getAllUsers() {
        return await UserModel.find({});
    }

    // Join event handler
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


    // Leave event handler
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

    // change password from user profile page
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

