import loginUser, {
  refreshUserAccessToken,
  verifyEmail,
  sendResetPasswordEmailToUser,
  verifyResetTokenPayload,
  updateUserPassword,
  createAccount,
} from '@/services/auth.service';
import { OK, UNAUTHORIZED, CREATED } from '@/constants/http';
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  verificationCodeSchema,
  registerSchema,
} from '@/validation/auth.schema';
import { verifyToken } from '@/utils/jwt';
import appAssert from '@/utils/appAssert';
import catchErrors from '@/utils/catchErrors';
import {
  clearAuthCookies,
  getAccessTokenCookieOptions,
  getRefreshTokenCookieOptions,
  setAuthCookies,
} from '@/utils/cookies';
import SessionModel from '@/models/session.model';
import AppErrorCode from '@/constants/appErrorCode';
import sharp from 'sharp';

/**
 * Register a new user account.
 */
export const registerHandler = catchErrors(async (req, res) => {
  // 1. Create a temporary info object to construct the user's data
  const registerInfo: any = { ...req.body };

  // 2. If multer detects an image file added, then reconstruct it
  if (req.file) {
    const compressedBuffer = await sharp(req.file.buffer)
      .resize({ width: 800 }) // Resize to 800px width, maintain aspect ratio
      .jpeg({ quality: 75 }) // Compress to 75% quality as JPEG
      .toBuffer();

    registerInfo.avatar = {
      data: compressedBuffer, // the raw bytes
      contentType: req.file.mimetype, // e.g. "image/png"
    };
  }

  // 3. Save it into a request
  const request = registerSchema.parse({
    ...registerInfo,
    userAgent: req.headers['user-agent'],
  });

  // 4. Pass it into the service body and create a fully populated user
  const { user, accessToken, refreshToken } = await createAccount({
    ...request,
  });

  const avatarURL = req.file
    ? `${req.protocol}://${req.get('host')}/api/users/${user._id}/avatar`
    : undefined;

  // 5. Return the user with avatar URL
  return setAuthCookies({ res, accessToken, refreshToken })
    .status(CREATED)
    .json({
      user,
      avatarURL,
    });
});

/**
 * Log in a user and set authentication cookies.
 */
export const loginHandler = catchErrors(async (req, res) => {
  const request = loginSchema.parse({
    ...req.body,
    userAgent: req.headers['user-agent'],
  });

  const { user, accessToken, refreshToken } = await loginUser(request);

  return setAuthCookies({ res, accessToken, refreshToken })
    .status(OK)
    .json(user);
});

/**
 * Log out the user and clear authentication cookies.
 */
export const logoutHandler = catchErrors(async (req, res) => {
  const accessToken = req.cookies.accessToken as string | undefined;
  const { payload } = verifyToken(accessToken || '');

  if (payload) {
    // Remove session from database
    await SessionModel.findByIdAndDelete(payload.sessionId);
  }

  return clearAuthCookies(res);
});

/**
 * Refresh access and refresh tokens.
 */
export const refreshHandler = catchErrors(async (req, res) => {
  const refreshToken = req.cookies.refreshToken as string | undefined;
  appAssert(
    refreshToken,
    UNAUTHORIZED,
    'Missing refresh token',
    AppErrorCode.InvalidRefreshToken
  );

  const { accessToken, newRefreshToken } = await refreshUserAccessToken(
    refreshToken
  );

  if (newRefreshToken) {
    res.cookie('refreshToken', newRefreshToken, getRefreshTokenCookieOptions());
  }

  return res
    .status(OK)
    .cookie('accessToken', accessToken, getAccessTokenCookieOptions())
    .json({ message: 'Access token refreshed' });
});

/**
 * Verify user email using verification code.
 */
export const verifyEmailHandler = catchErrors(async (req, res) => {
  const verificationCode = verificationCodeSchema.parse(req.params);

  await verifyEmail(verificationCode);

  return res.status(OK).json({ message: 'Email verified' });
});

/**
 * Send a password reset email to the user.
 */
export const forgotPasswordHandler = catchErrors(async (req, res) => {
  const { email } = forgotPasswordSchema.parse(req.body);

  await sendResetPasswordEmailToUser(email);

  return res.status(OK).json({
    message:
      'Verification code sent, please check your email to reset password',
  });
});

/**
 * Reset user password using verification code.
 */
export const resetPasswordHandler = catchErrors(async (req, res) => {
  const { password, verificationCode } = resetPasswordSchema.parse(req.body);

  // Verify token and get the user ID
  const userId = await verifyResetTokenPayload(verificationCode);
  appAssert(userId, UNAUTHORIZED, 'Invalid or expired reset token');

  // Update the user's password
  await updateUserPassword(userId, password);

  return res.status(OK).json({ message: 'Password updated successfully' });
});
