import { Request, Response, NextFunction } from 'express';
import catchError from '../utils/catchErrors';
import mongoose from 'mongoose';
import UserModel, { userModel } from '../models/users.model';
import { NOT_FOUND, OK } from '../constants/http';
import appAssert from '../utils/appAssert';

// LOGGED IN USER functions:

// GET logged in user
export const getAllUsers = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const user = await UserModel.findById(req.userId);
    appAssert(user, NOT_FOUND, 'User not found');
    res.status(OK).json(user);
  }
);

// ADMIN user functions:

// GET user by ID
export const getUserById = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid user ID' });
      return;
    }

    const user = await UserModel.findById(id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json(user);
  }
);

// GET user by name
export const getUserByName = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { name } = req.params;

    const users = await UserModel.find({ name: new RegExp(name, 'i') }); // case-insensitive
    if (!users.length) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json(users);
  }
);

// DELETE user
export const deleteUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid user ID' });
      return;
    }

    const deletedUser = await UserModel.findByIdAndDelete(id);
    if (!deletedUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json(deletedUser);
  }
);

// UPDATE user
export const updateUser = catchError(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid user ID' });
      return;
    }

    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json(updatedUser);
  }
);
