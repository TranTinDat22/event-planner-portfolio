import loginUser, {
    refreshUserAccessToken,
    verifyEmail,
    sendResetPasswordEmailToUser,
    verifyResetTokenPayload,
    updateUserPassword,
    createAccount,
} from "@/services/auth.service";
import { Request, Response } from "express";
import { OK, UNAUTHORIZED, CREATED } from "@/constants/http";
import {
    emailSchema,
    forgotPasswordSchema,
    loginSchema,
    resetPasswordSchema,
    verificationCodeSchema,
    registerSchema,
} from "@/validation/auth.schema";
import { verifyToken } from "@/utils/jwt";
import appAssert from "@/utils/appAssert";
import catchErrors from "@/utils/catchErrors";
import {
    clearAuthCookies,
    getAccessTokenCookieOptions,
    getRefreshTokenCookieOptions,
    setAuthCookies,
} from "@/utils/cookies";
import SessionModel from "@/models/session.model";
import UserService from "@/services/user.service";
import mongoose from "mongoose";
import AppErrorCode from "@/constants/appErrorCode";
// Validate Login function

// Register function
export const registerHandler = catchErrors(async (req, res) => {
    const request = registerSchema.parse({
        ...req.body,
        userAgent: req.headers["user-agent"],
    });

    const { user, accessToken, refreshToken } = await createAccount({
        ...request,
        avatar: req.body.file?.filename || undefined,
    });

    return setAuthCookies({ res, accessToken, refreshToken })
        .status(CREATED)
        .json(user);
});

// Login function
export const loginHandler = catchErrors(async (req, res) => {
    const request = loginSchema.parse({
        ...req.body,
        userAgent: req.headers["user-agent"],
    });

    const { user, accessToken, refreshToken } = await loginUser(request);

    // set cookies
    return setAuthCookies({ res, accessToken, refreshToken })
        .status(OK)
        .json(user);
});

// Logout the user
export const logoutHandler = catchErrors(async (req, res) => {
    const accessToken = req.cookies.accessToken as string | undefined;
    const { payload } = verifyToken(accessToken || "");

    if (payload) {
        await SessionModel.findByIdAndDelete(payload.sessionId); // Determine the payload is actually the access token not the refresh token
    }

    return clearAuthCookies(res);
});

// Refresh Token
export const refreshHandler = catchErrors(async (req, res) => {
    console.log(req.cookies.refreshToken);
    const refreshToken = req.cookies.refreshToken as string | undefined;
    appAssert(refreshToken, UNAUTHORIZED, "Missing refresh token");

    const { accessToken, newRefreshToken } = await refreshUserAccessToken(
        refreshToken
    );

    if (newRefreshToken) {
        res.cookie(
            "refreshToken",
            newRefreshToken,
            getRefreshTokenCookieOptions()
        );
    }

    return res
        .status(OK)
        .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
        .json({ message: "Access token refreshed" });
});

// Get a verify email
export const verifyEmailHandler = catchErrors(async (req, res) => {
    const verificationCode = verificationCodeSchema.parse(req.params); // Get the user ID from the code

    await verifyEmail(verificationCode);

    return res.status(OK).json({ message: "Email verified" });
});

// Forgot password handler
export const forgotPasswordHandler = catchErrors(async (req, res) => {
    // Extract email in the schema format
    const { email } = forgotPasswordSchema.parse(req.body);

    await sendResetPasswordEmailToUser(email);

    return res.status(OK).json({
        message:
            "Verification code sent, please check your email to reset password",
    });
});

// Reset password handler
export const resetPasswordHandler = catchErrors(async (req, res) => {
    // 1. Get the new password and jwt token (must be verified) and update the user
    const { password, verificationCode } = resetPasswordSchema.parse(req.body);
    // Verify token and get the user ID
    const userId = await verifyResetTokenPayload(verificationCode);
    appAssert(userId, UNAUTHORIZED, "Invalid or expired reset token");

    // 2. Save the password
    await updateUserPassword(userId, password);

    // 3. Send the message
    return res.status(OK).json({ message: "Password updated successfully" });
});

export const introspectUser = catchErrors(
    async (req: Request, res: Response): Promise<void> => {
        try {
            // Kiểm tra xem userId có trong request không
            const userId =
                req.userId instanceof mongoose.Types.ObjectId
                    ? req.userId.toString()
                    : req.userId;

            // Kiểm tra xem userId có hợp lệ không
            appAssert(
                userId,
                UNAUTHORIZED,
                "Unauthorized user",
                AppErrorCode.InvalidAccessToken
            );

            const user = await UserService.getUserById(userId);

            // Kiểm tra xem người dùng có tồn tại không
            appAssert(user, 404, "User not found", AppErrorCode.UserNotFound);

            res.status(200).json({
                status: "success",
                result: {
                    isAuthenticated: true,
                    user,
                },
            });
        } catch (error) {
            console.error("Error introspecting user:", error);
            res.status(500).json({
                status: "error",
                message: "Internal server error",
            });
        }
    }
);