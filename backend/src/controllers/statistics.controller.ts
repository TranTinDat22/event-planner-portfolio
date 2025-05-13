import { Request, Response } from "express";
import {
    getAllStat,
    getDiscussionStats,
    getEventStats,
    getInvitationStats,
    getUserStats,
} from "@/services/statistics.service";

/**
 * Controller to handle the retrieval of all statistics.
 */
export const getAllStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await getAllStat();
        res.json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve all statistics",
            error,
        });
    }
};

/**
 * Controller to handle the retrieval of user statistics.
 */
export const getUserStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await getUserStats();
        res.json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve user statistics",
            error,
        });
    }
};

/**
 * Controller to handle the retrieval of event statistics.
 */
export const getEventStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await getEventStats();
        res.json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve event statistics",
            error,
        });
    }
};

/**
 * Controller to handle the retrieval of discussion statistics.
 */
export const getDiscussionStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await getDiscussionStats();
        res.json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve discussion statistics",
            error,
        });
    }
};

/**
 * Controller to handle the retrieval of invitation statistics.
 */
export const getInvitationStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await getInvitationStats();
        res.json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve invitation statistics",
            error,
        });
    }
};
