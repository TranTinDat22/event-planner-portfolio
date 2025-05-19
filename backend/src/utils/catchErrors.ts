import { Request, Response, NextFunction } from "express";

/**
 * Type definition for an asynchronous Express route handler.
 */
type AsyncHandler = (
    req: Request,
    res: Response,
    next: NextFunction
) => Promise<any>;

/**
 * Wraps an async route handler to catch errors and pass them to Express error middleware.
 * @param handler - The async route handler to wrap.
 * @returns A new handler that catches errors and calls next(error).
 */
const catchErrors =
    (handler: AsyncHandler): AsyncHandler =>
    async (req, res, next) => {
        try {
            await handler(req, res, next);
        } catch (error) {
            next(error);
        }
    };

export default catchErrors;
