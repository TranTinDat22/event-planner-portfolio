import { Request, Response } from "express";
import {
    getAllStat,
    getDiscussionStats,
    getEventStats,
    getInvitationStats,
    getUserStats,
    getNotificationStats,
} from "@/services/statistics.service";
import catchError from "@/utils/catchErrors";

/**
 * Controller to handle the retrieval of all statistics.
 */
export const getAllStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getAllStat();
        res.json(stats);
    }
);

/**
 * Controller to handle the retrieval of user statistics.
 */
export const getUserStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getUserStats();
        res.json(stats);
    }
);

/**
 * Controller to handle the retrieval of event statistics.
 */
export const getEventStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getEventStats();
        res.json(stats);
    }
);

/**
 * Controller to handle the retrieval of discussion statistics.
 */
export const getDiscussionStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getDiscussionStats();
        res.json(stats);
    }
);

/**
 * Controller to handle the retrieval of invitation statistics.
 */
export const getInvitationStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getInvitationStats();
        res.json(stats);
    }
);

/**
 * Controller to handle the retrieval of notification statistics.
 */
export const getNotificationStatistics = catchError(
    async (req: Request, res: Response) => {
        const stats = await getNotificationStats();
        res.json(stats);
    }
);