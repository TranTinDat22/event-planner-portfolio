import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import UserModel from '@/models/users.model';
import { verifyToken, AccessTokenPayload } from '@/utils/jwt';
import appAssert from '@/utils/appAssert';
import { UNAUTHORIZED } from '@/constants/http';
import AppErrorCode from '@/constants/appErrorCode';

export const protectRoute = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.jwt as string | undefined;

    appAssert(
      token,
      UNAUTHORIZED,
      'Unauthorized: No token provided',
      AppErrorCode.InvalidAccessToken
    );

    const { error, payload } = verifyToken<AccessTokenPayload>(token);

    appAssert(
      payload,
      UNAUTHORIZED,
      error === 'jwt expired' ? 'Token expired' : 'Invalid token',
      AppErrorCode.InvalidAccessToken
    );

    const { userId } = payload;

    const user = await UserModel.findById(userId).select('-password');
    appAssert(
      user,
      UNAUTHORIZED,
      'Unauthorized: User not found',
      AppErrorCode.AUTH_USER_NOT_FOUND
    );

    // Assign user and optionally userId to the request
    req.user = user;
    req.userId = user._id as mongoose.Types.ObjectId;

    next();
  } catch (error: any) {
    console.error('Error in protectRoute middleware:', error.message);
    next(error); // ✅ Call next with error instead of returning a response
  }
};

export default protectRoute;
