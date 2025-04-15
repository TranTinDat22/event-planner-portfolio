import User, { IUser } from '../models/users.model';
import bcrypt from 'bcrypt';
import { JWT_REFRESH_SECRET, JWT_SECRET } from '../constants/env';
import jwt from 'jsonwebtoken';
import SessionModel from '../models/session.model';
import { UNAUTHORIZED } from '../constants/http';
import appAssert from '../utils/appAssert';

// Create a parameter for the login service, this takes in only the user's entered username and password
export type loginAccountParams = {
  email: string;
  password: string;
  userAgent?: string;
};

export const loginUser = async ({
  email,
  password,
  userAgent,
}: loginAccountParams) => {

  // Get the user by email
  const user = await User.findOne({ email });

  // Check user exists
  // 1. Check user's value
  // if(!user){
  //   throw new Error('User not found');
  // }

  // 2. appAssert
  appAssert(user, UNAUTHORIZED, "Invalid email or password");

  // validate the password from the request
  const isValid = await user.comparePassword(password);
  appAssert(isValid, UNAUTHORIZED, "Invalid email or password");

  // Create a session
  const userID = user._id;
  const session = await SessionModel.create({
    userID,
    userAgent,
  });

  const sessionInfo = {
    sessionId: session._id,
  }

  // Sign access and refresh tokens 
  const refreshToken = jwt.sign(
    sessionInfo,
    JWT_REFRESH_SECRET,
    {
      audience: ["user"],
      expiresIn: "30d",
    }
  );

  const accessToken = jwt.sign(
    {
      ...sessionInfo,
      userId: user._id,
    },
    JWT_SECRET,
    {
      audience: ["user"],
      expiresIn: "15m",
    }
  );

  // Return the user and tokens
  return {
    user: user.omitPassword(),
    accessToken,
    refreshToken,
  }
};

export default loginUser;


