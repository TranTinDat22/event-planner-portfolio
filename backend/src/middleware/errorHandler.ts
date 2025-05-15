import { BAD_REQUEST, INTERNAL_SERVER_ERROR } from "@/constants/http";
import { ErrorRequestHandler, Response, NextFunction } from "express";
import AppError from "@/utils/appError";
import { z, ZodError } from "zod";

// Error handling middleware for Express.js applications
// Handles specific errors:

// Handles Zod validation errors
const handleZodError = (res: Response, error: z.ZodError) => {
    const errors = error.issues.map((error) => ({
        path: error.path.join("."),
        message: error.message,
    }));
    return res.status(BAD_REQUEST).json({
        message: error.message,
        errors,
    });
};

// Handles application-specific errors
const handleAppError = (res: Response, err: AppError) => {
    console.log("\nreached app error: ", err.message);
    return res.status(err.statusCode).json({
        success: false,
        message: err.message,
        errorCode: err.errorCode,
    });
};

// Main error handler function
const errorHandler: ErrorRequestHandler = (error, req, res, next): void => {
    console.log(`PATH: ${req.path}`, error);

    if (error instanceof ZodError) {
        handleZodError(res, error); // no return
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
