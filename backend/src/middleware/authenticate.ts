import AppErrorCode from "@/constants/appErrorCode";
import { UNAUTHORIZED } from "@/constants/http";
import { RequestHandler } from "express";
import appAssert from "@/utils/appAssert";
import { verifyToken, AccessTokenPayload } from "@/utils/jwt";
import mongoose from "mongoose";

/**
 * Middleware to authenticate the user by verifying the access token from cookies.
 * Attaches userId and sessionId as ObjectId to the request object.
 */
const authenticate: RequestHandler = (req, res, next) => {
    // Retrieve access token from cookies
    const accessToken = req.cookies.accessToken as string | undefined;

    // Assert that the access token exists
    appAssert(
        accessToken,
        UNAUTHORIZED,
        "Unauthorized user",
        AppErrorCode.InvalidAccessToken
    );

    // Verify the access token and extract payload
    const { error, payload } = verifyToken<AccessTokenPayload>(accessToken);

    // Assert that the payload exists and handle token errors
    appAssert(
        payload,
        UNAUTHORIZED,
        error === "jwt expired" ? "Token expired" : "Invalid token",
        AppErrorCode.InvalidAccessToken
    );

    // Destructure userId and sessionId from payload
    const { userId, sessionId } = payload as AccessTokenPayload;

    // Attach userId and sessionId as ObjectId to the request object
    req.userId = new mongoose.Types.ObjectId(userId);
    req.sessionId = new mongoose.Types.ObjectId(sessionId);

    next();
};

export default authenticate;
