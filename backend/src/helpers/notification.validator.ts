import { NOT_FOUND } from "@/constants/http";
import { Response } from "express";

/**
 * Helper to validate notification creation request body.
 */
export const validateNotificationBody = (body: any, res: Response): boolean => {
    const { title, description, receiverId } = body;
    if (!title || !description || !receiverId) {
        res.status(NOT_FOUND).json({
            error: "Missing components in body of request",
        });
        return false;
    }
    return true;
};
