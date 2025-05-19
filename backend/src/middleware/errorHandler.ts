import { BAD_REQUEST, INTERNAL_SERVER_ERROR } from "@/constants/http";
import { ErrorRequestHandler, Response } from "express";
import AppError from "@/utils/appError";
import { z, ZodError } from "zod";

/**
 * Handles Zod validation errors and sends a formatted response.
 * @param res Express response object
 * @param error ZodError instance
 */
const handleZodError = (res: Response, error: z.ZodError) => {
    const errors = error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
    }));
    return res.status(BAD_REQUEST).json({
        message: "Validation failed",
        errors,
    });
};

/**
 * Handles application-specific errors and sends a formatted response.
 * @param res Express response object
 * @param error AppError instance
 */
const handleAppError = (res: Response, error: AppError) => {
    console.error("AppError:", error.message);
    return res.status(error.statusCode).json({
        success: false,
        message: error.message,
        errorCode: error.errorCode,
    });
};

/**
 * Express error handling middleware.
 * Handles Zod validation errors, application errors, and generic errors.
 */
const errorHandler: ErrorRequestHandler = (error, req, res, _next): void => {
    console.error(`Error at path: ${req.path}:`, error);

    if (error instanceof ZodError) {
        handleZodError(res, error);
        return;
    }

    if (error instanceof AppError) {
        handleAppError(res, error);
        return;
    }

    res.status(INTERNAL_SERVER_ERROR).json({
        message: error.message || "Internal Server Error",
    });
};

export default errorHandler;
