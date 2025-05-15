import { z } from "zod";
import { NOT_FOUND, OK } from "@/constants/http";
import SessionModel from "@/models/session.model";
import catchErrors from "@/utils/catchErrors";
import appAssert from "@/utils/appAssert";

/**
 * Retrieves all active sessions for the logged-in user.
 * Only sessions that have not expired are returned.
 */
export const getSessionsHandler = catchErrors(async (req, res) => {
    // Debug: Log user and session IDs
    console.log(req.userId, req.sessionId);

    // Find all active sessions for the user, sorted by creation date (newest first)
    const sessions = await SessionModel.find(
        {
            userId: req.userId,
            expiresAt: { $gt: Date.now() },
        },
        {
            _id: 1,
            userAgent: 1,
            createdAt: 1,
        },
        {
            sort: { createdAt: -1 },
        }
    );

    // Return the sessions, marking the current session if needed
    return res.status(OK).json(
        sessions.map((session) => ({
            ...session.toObject(),
        }))
    );
});

/**
 * Deletes a session by its ID for the logged-in user.
 * Returns a message if the session was removed, or NOT_FOUND if not found.
 */
export const deleteSessionHandler = catchErrors(async (req, res) => {
    // Validate and parse the session ID from request parameters
    const sessionId = z.string().parse(req.params.id);

    // Attempt to delete the session belonging to the user
    const deletedSession = await SessionModel.findOneAndDelete({
        _id: sessionId,
        userId: req.userId,
    });

    // Assert that the session was found and deleted
    appAssert(deletedSession, NOT_FOUND, "Session not found");

    // Respond with success message
    return res.status(OK).json({ message: "Session removed" });
});
