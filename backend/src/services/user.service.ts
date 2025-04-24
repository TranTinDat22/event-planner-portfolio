import mongoose from 'mongoose';
import UserModel from '../models/users.model';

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
    return await UserModel.findById(userId);
  }

  // Search users by name (case-insensitive)
  static async getUserByName(name: string) {
    return await UserModel.find({ 
      name: new RegExp(name, 'i') 
    });
  }

  static async createUser(userData: any) {
    const user = new UserModel(userData);
    return await user.save();
  }

  // Update user profile
  static async updateUser(userId: string, updateData: UpdateUserData) {
    return await UserModel.findByIdAndUpdate(
      userId, 
      updateData, 
      { 
        new: true,
        runValidators: true 
      }
    );
  }

  // Delete user (admin only)
  static async deleteUser(userId: string) {
    return await UserModel.findByIdAndDelete(userId);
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
}