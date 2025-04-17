import UserModel, { userModel } from '../models/users.model';
import SessionModel from '../models/session.model';
import {
  INTERNAL_SERVER_ERROR,
  NOT_FOUND,
  UNAUTHORIZED,
} from '../constants/http';
import appAssert from '../utils/appAssert';
import {
  signToken,
  refreshTokenSignOptions,
  verifyToken,
  RefreshTokenPayload,
  generateResetToken,
  accessTokenSignOptions,
  verifyResetToken,
} from '../utils/jwt';
import { ONE_DAY_MS, thirtyDaysFromNow } from '../utils/date';
import VerificationCodeModel from '../models/verificationCode.model';
import VerificationCodeType from '../constants/verificationCodeTypes';
import { sendResetPasswordEmail } from '../utils/nodemailer';

// LOGIN & REGISTER USER SERVICE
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
  const user = await UserModel.findOne({ email });

  // Check user exists
  // 1. Check user's value
  // if(!user){
  //   throw new Error('User not found');
  // }

  // 2. appAssert
  appAssert(user, UNAUTHORIZED, 'Invalid email or password');

  // validate the password from the request
  const isValid = await user.comparePassword(password);
  appAssert(isValid, UNAUTHORIZED, 'Invalid email or password');

  // Create a session
  const userID = user._id;
  const session = await SessionModel.create({
    userID,
    userAgent,
  });

  const sessionInfo = {
    sessionId: session._id,
  };

  // Sign access and refresh tokens
  const refreshToken = signToken(sessionInfo, refreshTokenSignOptions);

  const accessToken = signToken({
    ...sessionInfo,
    userId: user._id,
  });

  // Return the user and tokens
  return {
    user: user.omitPassword(), // Return everything but the password
    accessToken,
    refreshToken,
  };
};

// REFRESH USER's REFRESH TOKEN
export const refreshUserAccessToken = async (refreshToken: string) => {
  // Pass the refresh Token as well as the sign options to verify the refresh token, w/o the sign options it will be considered as an access token
  const { payload } = verifyToken<RefreshTokenPayload>(refreshToken, {
    secret: refreshTokenSignOptions.secret,
  });
  appAssert(payload, UNAUTHORIZED, 'Invalid refresh token');

  // Assign new session to the user
  const session = await SessionModel.findById(payload.sessionId);
  const now = Date.now();
  appAssert(
    session && session.expiresAt.getTime() > now,
    UNAUTHORIZED,
    'Session expired'
  );

  // Refresh session for another 30 days before their session expires
  const sessionNeedsRefresh = session.expiresAt.getTime() - now;
  if (sessionNeedsRefresh < ONE_DAY_MS) {
    session.expiresAt = thirtyDaysFromNow();
    await session.save();
  }

  // Create a new access token
  const accessToken = signToken({
    userId: session.userId,
    sessionId: session._id,
  });

  const newRefreshToken = sessionNeedsRefresh
    ? signToken({ sessionId: session._id }, refreshTokenSignOptions)
    : undefined;

  return {
    accessToken,
    newRefreshToken,
  };
};

// VERIFY USER's EMAIL ADDRESS
export const verifyEmail = async (code: string) => {
  // get the verification code
  const validCode = await VerificationCodeModel.findOne({
    _id: code,
    type: VerificationCodeType.EmailVerification,
    expiresAt: { $gt: Date.now() },
  });
  appAssert(validCode, NOT_FOUND, 'Invalid or expires verification code');

  // update user as verified
  const updatedUser = await UserModel.findByIdAndUpdate(
    validCode.userId,
    { verified: true },
    { new: true }
  );
  appAssert(updatedUser, INTERNAL_SERVER_ERROR, 'Failed to verify by email');

  // Delete the code once the user is verified
  await validCode.deleteOne();

  return {
    user: updatedUser.omitPassword(),
  };
};

// UPDATE USER SERVICES
export const updateUserPassword = async (userId: string, newPassword: string) => {
  const user = await UserModel.findById(userId);
  appAssert(user, NOT_FOUND, 'User not found');

  user.password = newPassword;
  await user.save();

  return user.omitPassword();
};

export const sendResetPasswordEmailToUser = async (email: string) => {
  // Get user by email
  const user = await UserModel.findOne({ email });
  appAssert(user, NOT_FOUND, 'User not found');

  // Send the verification code
  const token = generateResetToken(user.id);
  await sendResetPasswordEmail(
    email,
    token,
    VerificationCodeType.PasswordReset
  );

  // return the token
  console.log('Reset token:', token);
};

export const verifyResetTokenPayload = async (token: string) => {
  // Verify the token and get the payload
  try {
    const { userId } = verifyResetToken(token); // call jwt.ts util
    return userId;
  } catch (error: any) {
    return error.message;
  }
};

export default loginUser;
