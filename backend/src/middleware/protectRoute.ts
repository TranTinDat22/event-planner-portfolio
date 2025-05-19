import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import UserModel from "@/models/users.model";
import { verifyToken, AccessTokenPayload } from "@/utils/jwt";
import appAssert from "@/utils/appAssert";
import { UNAUTHORIZED } from "@/constants/http";
import AppErrorCode from "@/constants/appErrorCode";

/**
 * Middleware to protect routes by verifying JWT and user existence.
 * Attaches the authenticated user and userId to the request object.
 */
export const protectRoute = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Retrieve JWT from cookies
        const token = req.cookies.jwt as string | undefined;

        // Assert token presence
        appAssert(
            token,
            UNAUTHORIZED,
            "Unauthorized: No token provided",
            AppErrorCode.InvalidAccessToken
        );

        // Verify token and extract payload
        const { error, payload } = verifyToken<AccessTokenPayload>(token);

        // Assert valid payload
        appAssert(
            payload,
            UNAUTHORIZED,
            error === "jwt expired" ? "Token expired" : "Invalid token",
            AppErrorCode.InvalidAccessToken
        );

        const { userId } = payload;

        // Find user by ID and exclude password field
        const user = await UserModel.findById(userId).select("-password");
        appAssert(
            user,
            UNAUTHORIZED,
            "Unauthorized: User not found",
            AppErrorCode.AUTH_USER_NOT_FOUND
        );

        // Attach user and userId to request object for downstream use
        req.user = user;
        req.userId = user._id as mongoose.Types.ObjectId;

        next();
    } catch (err: any) {
        // Log error and pass to error handler
        console.error("Error in protectRoute middleware:", err.message);
        next(err);
    }
};

export default protectRoute;
