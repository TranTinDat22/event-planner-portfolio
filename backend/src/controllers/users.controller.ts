import { Request, Response } from 'express';
import mongoose from 'mongoose';
import catchError from '@/utils/catchErrors';
import appAssert from '@/utils/appAssert';
import UserService from '@/services/user.service';
import { BAD_REQUEST, NOT_FOUND, OK } from '@/constants/http';
import UserModel from '@/models/users.model';

/**
 * Get the currently logged-in user.
 */
export const getCurrentUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const user = await UserService.getCurrentUser(req.userId);
    appAssert(user, NOT_FOUND, 'User not found');
    res.status(OK).json(user);
  }
);

/**
 * Get all users.
 */
export const getAllUsers = catchError(
  async (_req: Request, res: Response): Promise<void> => {
    const users = await UserService.getAllUsers();
    res.status(OK).json(users);
  }
);

/**
 * Get the user by image id
 */
export const getUserImage = catchError(async (req: Request, res: Response) => {
  const user = await UserModel.findById(req.params.id);

  if (!user || !user.avatar || !user.avatar.data) {
    return;
  }

  res.set('Content-Type', user?.avatar?.contentType.toString());
  res.send(user?.avatar?.data);
});

/**
 * Get a user by their ID.
 */
export const getUserById = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(id),
      BAD_REQUEST,
      'Invalid user ID'
    );

    const user = await UserService.getUserById(id);
    appAssert(user, NOT_FOUND, 'User not found');
    res.status(OK).json(user);
  }
);

/**
 * Get users by their name.
 */
export const getUserByName = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { name } = req.params;
    appAssert(name, BAD_REQUEST, 'Name parameter is required');

    const users = await UserService.getUserByName(name);
    appAssert(users, NOT_FOUND, 'User not found');
    res.status(OK).json(users);
  }
);

/**
 * Get a user by their username.
 */
export const getUserByUsername = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const encodedUsername = req.params.username;
    const decodedUsername = decodeURIComponent(encodedUsername);

    appAssert(decodedUsername, BAD_REQUEST, 'Username parameter is required');

    const user = await UserService.findUserByUsername(decodedUsername);
    appAssert(user, NOT_FOUND, 'User not found');

    res.status(OK).json(user);
  }
);

/**
 * Update a user's account details.
 */
export const updateUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    // 1. Check params id if it is a valid ObjectId
    const { id } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(id),
      BAD_REQUEST,
      'Invalid user ID'
    );

    // 2. Check updateData and user's avatar
    const updateData: any = { ...req.body };

    if (req.file) {
      updateData.avatar = {
        data: req.file.buffer, // the raw bytes
        contentType: req.file.mimetype, // e.g. "image/png"
      };
    }

    // 3. Update user in service and check user's existence
    const updatedUser = await UserService.updateUser(id, updateData);
    appAssert(updatedUser, NOT_FOUND, 'User not found');

    res.status(OK).json(updatedUser);
  }
);

/**
 * Delete a user (admin only).
 */
export const deleteUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(id),
      BAD_REQUEST,
      'Invalid user ID'
    );

    const deletedUser = await UserService.deleteUser(id);
    appAssert(deletedUser, NOT_FOUND, 'User not found');
    res.status(OK).json(deletedUser);
  }
);

/**
 * Create a new user (admin only).
 */
export const createUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const newUser = await UserService.createUser(req.body);
    res.status(OK).json(newUser);
  }
);

/**
 * Add the current user to an event.
 */
export const joinEvent = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { eventId } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(eventId),
      BAD_REQUEST,
      'Invalid event ID'
    );

    const updatedUser = await UserService.joinEvent(req.userId, eventId);
    appAssert(updatedUser, NOT_FOUND, 'User not found');
    res.status(OK).json(updatedUser);
  }
);

/**
 * Remove the current user from an event.
 */
export const leaveEvent = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { eventId } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(eventId),
      BAD_REQUEST,
      'Invalid event ID'
    );

    const updatedUser = await UserService.leaveEvent(req.userId, eventId);
    appAssert(updatedUser, NOT_FOUND, 'User not found');
    res.status(OK).json(updatedUser);
  }
);

/**
 * Change a user's password.
 */
export const changeUserPassword = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    const result = await UserService.changePassword(
      id,
      currentPassword,
      newPassword
    );
    res.status(OK).json(result);
  }
);
