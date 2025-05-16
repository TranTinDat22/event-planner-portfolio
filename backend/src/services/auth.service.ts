import UserModel from "@/models/users.model";
import SessionModel from "@/models/session.model";
import {
    INTERNAL_SERVER_ERROR,
    NOT_FOUND,
    UNAUTHORIZED,
} from "@/constants/http";
import appAssert from "@/utils/appAssert";
import {
    signToken,
    REFRESH_TOKEN_SIGN_OPTIONS,
    verifyToken,
    RefreshTokenPayload,
    generateResetToken,
    ACCESS_TOKEN_SIGN_OPTIONS,
    verifyResetToken,
} from "@/utils/jwt";
import {
    ONE_DAY_MS,
    getThirtyDaysFromNow,
    getOneYearFromNow,
} from "@/utils/date";
import VerificationCodeModel from "@/models/verificationCode.model";
import VerificationCodeType from "@/constants/verificationCodeTypes";
import { sendResetPasswordEmail } from "@/utils/nodemailer";
import AppErrorCode from "@/constants/appErrorCode";

// Types
export type CreateAccountParams = {
    username: string;
    name: string;
    email: string;
    password: string;
    dateOfBirth: Date;
    avatar?: string;
    userAgent?: string;
};

export type LoginAccountParams = {
    email: string;
    password: string;
    userAgent?: string;
};

/**
 * Create a new user account.
 */
export const createAccount = async (data: CreateAccountParams) => {
    // Check for existing username
    const existingUsername = await UserModel.exists({ name: data.name });
    if (existingUsername) {
        throw new Error("Username already exists");
    }

    // Check for existing email
    const existingUser = await UserModel.exists({ email: data.email });
    if (existingUser) {
        throw new Error("This email already exists");
    }

    // Create new user
    const user = await UserModel.create({
        username: data.username,
        name: data.name,
        email: data.email,
        password: data.password,
        dateOfBirth: data.dateOfBirth,
        avatar: data.avatar,
    });

    // // Create verification code for email verification
    // await VerificationCodeModel.create({
    //     userId: user._id,
    //     type: VerificationCodeType.EmailVerification,
    //     expiresAt: getOneYearFromNow(),
    // });

    // Create a session
    const session = await SessionModel.create({
        userId: user._id,
        userAgent: data.userAgent,
    });

    // Sign tokens
    const refreshToken = signToken(
        { sessionId: session._id as string },
        REFRESH_TOKEN_SIGN_OPTIONS
    );
    const accessToken = signToken({
        userId: user._id as string,
        sessionId: session._id as string,
    });

    return {
        user: user.omitPassword(),
        refreshToken,
        accessToken,
    };
};

/**
 * Log in a user with email and password.
 */
export const loginUser = async ({
    email,
    password,
    userAgent,
}: LoginAccountParams) => {
    // Get the user by email
    const user = await UserModel.findOne({ email });

    // Assert user exists
    appAssert(
        user,
        UNAUTHORIZED,
        "Invalid email or password",
        AppErrorCode.AUTH_INVALID_CREDENTIALS
    );

    // Validate password
    const isValid = await user.comparePassword(password);
    appAssert(
        isValid,
        UNAUTHORIZED,
        "Invalid email or password",
        AppErrorCode.AUTH_INVALID_CREDENTIALS
    );

    // Create a session
    const session = await SessionModel.create({
        userId: user._id,
        userAgent,
    });

    // Sign tokens
    const sessionInfo = { sessionId: session._id as string };
    const refreshToken = signToken(sessionInfo, REFRESH_TOKEN_SIGN_OPTIONS);
    const accessToken = signToken({
        ...sessionInfo,
        userId: user._id as string,
    });

    return {
        user: user.omitPassword(),
        accessToken,
        refreshToken,
    };
};

/**
 * Refresh the user's access token using a refresh token.
 */
export const refreshUserAccessToken = async (refreshToken: string) => {
    // Verify the refresh token
    const { payload } = verifyToken<RefreshTokenPayload>(refreshToken, {
        secret: REFRESH_TOKEN_SIGN_OPTIONS.secret,
    });
    appAssert(
        payload,
        UNAUTHORIZED,
        "Invalid refresh token",
        AppErrorCode.InvalidRefreshToken
    );

    // Find session and check expiration
    const session = await SessionModel.findById(payload.sessionId);
    const now = Date.now();
    appAssert(
        session && session.expiresAt.getTime() > now,
        UNAUTHORIZED,
        "Session expired",
        AppErrorCode.InvalidSession
    );

    // Refresh session if it's about to expire
    const sessionNeedsRefresh = session.expiresAt.getTime() - now <= ONE_DAY_MS;
    if (sessionNeedsRefresh) {
        session.expiresAt = getThirtyDaysFromNow();
        await session.save();
    }

    const newRefreshToken = sessionNeedsRefresh
        ? signToken(
              { sessionId: session._id as string },
              REFRESH_TOKEN_SIGN_OPTIONS
          )
        : undefined;

    // Create a new access token
    const accessToken = signToken({
        userId: session.userId.toString(),
        sessionId: session._id as string,
    });

    return {
        accessToken,
        newRefreshToken,
    };
};

/**
 * Verify a user's email address using a verification code.
 */
export const verifyEmail = async (code: string) => {
    // Find the verification code
    const validCode = await VerificationCodeModel.findOne({
        _id: code,
        type: VerificationCodeType.EmailVerification,
        expiresAt: { $gt: Date.now() },
    });
    appAssert(validCode, NOT_FOUND, "Invalid or expired verification code");

    // Update user as verified
    const updatedUser = await UserModel.findByIdAndUpdate(
        validCode.userId,
        { verified: true },
        { new: true }
    );
    appAssert(updatedUser, INTERNAL_SERVER_ERROR, "Failed to verify by email");

    // Delete the code after verification
    await validCode.deleteOne();

    return {
        user: updatedUser.omitPassword(),
    };
};

/**
 * Update a user's password.
 */
export const updateUserPassword = async (
    userId: string,
    newPassword: string
) => {
    const user = await UserModel.findById(userId);
    appAssert(
        user,
        NOT_FOUND,
        "User not found",
        AppErrorCode.AUTH_USER_NOT_FOUND
    );

    user.password = newPassword;
    await user.save();

    return user.omitPassword();
};

/**
 * Send a reset password email to the user.
 */
export const sendResetPasswordEmailToUser = async (email: string) => {
    // Get user by email
    const user = await UserModel.findOne({ email });
    appAssert(
        user,
        NOT_FOUND,
        "User not found",
        AppErrorCode.AUTH_USER_NOT_FOUND
    );

    // Generate and send reset token
    const token = generateResetToken(user.id);
    await sendResetPasswordEmail(
        email,
        token,
        VerificationCodeType.PasswordReset
    );

    // Optionally log the token (for debugging)
    console.log("Reset token:", token);
};

/**
 * Verify the reset token payload.
 */
export const verifyResetTokenPayload = async (token: string) => {
    try {
        const { userId } = verifyResetToken(token);
        return userId;
    } catch (error: any) {
        return error.message;
    }
};

export default loginUser;
