import { Request, Response } from 'express';
import catchError from '@/utils/catchErrors';
import { BAD_REQUEST, NOT_FOUND, OK } from '@/constants/http';
import mongoose from 'mongoose';
import appAssert from '@/utils/appAssert';
import UserService from '@/services/user.service';

// GET: logged in user
export const getCurrentUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const user = await UserService.getCurrentUser(req.userId);
    appAssert(user, NOT_FOUND, 'User not found');
    res.status(OK).json(user);
  }
); 

// GET: All users
export const getAllUsers = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const users = await UserService.getAllUsers();
    res.status(OK).json(users);
  }
);

// GET: user by ID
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

// GET: user by name
export const getUserByName = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { name } = req.params;
    appAssert(name, BAD_REQUEST, 'Name parameter is required');

    const users = await UserService.getUserByName(name);
    appAssert(users, NOT_FOUND, 'User not found');
    res.status(OK).json(users);
  }
); 

export const getUserByUsername = async (req: Request, res: Response) => {
  const encodedUsername = req.params.username;
  const decodedUsername = decodeURIComponent(encodedUsername); // Important

  appAssert(decodedUsername, BAD_REQUEST, "Username parameter is required");

  const user = await UserService.findUserByUsername(decodedUsername);
  appAssert(user, NOT_FOUND, "User not found");

  res.status(OK).json(user);
};

// UPDATE: user"s account details
export const updateUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    appAssert(
      mongoose.Types.ObjectId.isValid(id),
      BAD_REQUEST,
      'Invalid user ID'
    );

    const updatedUser = await UserService.updateUser(id, req.body);
    appAssert(updatedUser, NOT_FOUND, 'User not found');
    res.status(OK).json(updatedUser);
  }
);

// ADMIN: DELETE user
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

// ADMIN: CREATE USER
export const createUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const newUser = await UserService.createUser(req.body);
    res.status(OK).json(newUser);
  }
);

// USER: JOIN EVENT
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

// USER: LEAVE EVENT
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

export const changeUserPassword = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    try {
      const result = await UserService.changePassword(
        id,
        currentPassword,
        newPassword
      );
      res.status(200).json(result);
    } catch (error: any) {
      console.error('Password update error:', error);
      res.status(400).json({ error: error.message });
    }
  }
);
