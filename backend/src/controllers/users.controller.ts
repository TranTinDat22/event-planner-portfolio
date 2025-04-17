import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import UserModel, { userModel } from '../models/users.model';

// GET all users
export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const users = await UserModel.find({});
    res.status(200).json(users);
  } catch (error) {
    next(error); // Passing error to error handler
  }
};

// GET user by ID
export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ message: 'Invalid user ID' });
  }

  try {
    const user = await UserModel.findById(id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error); // Pass error to next middleware
  }
};

// GET user by name
export const getUserByName = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { name } = req.params;

  try {
    const users = await UserModel.find({ name: new RegExp(name, 'i') }); // case-insensitive
    if (!users.length) {
      res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(users);
  } catch (error) {
    next(error); // Pass error to next middleware
  }
};

// CREATE user
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { username, name, email, password, dateOfBirth } = req.body;

  try {
    const newUser: userModel = await UserModel.create({
      username,
      name,
      email,
      password,
      dateOfBirth,
    });
    res.status(201).json(newUser);
  } catch (error) {
    next(error); // Pass error to next middleware
  }
};

// DELETE user
export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ message: 'Invalid user ID' });
  }

  try {
    const deletedUser = await UserModel.findByIdAndDelete(id);
    if (!deletedUser) {
      res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(deletedUser);
  } catch (error) {
    next(error); // Pass error to next middleware
  }
};

// UPDATE user
export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ message: 'Invalid user ID' });
  }

  try {
    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedUser) {
      res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    next(error); // Pass error to next middleware
  }
};
