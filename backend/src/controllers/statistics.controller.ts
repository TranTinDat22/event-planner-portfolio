import { Request, Response } from "express";
import statisticsService from "../services/statistics.service";

/**
 * Controller to handle the retrieval statistics.
 */
export const getAdminStatistics = async (req: Request, res: Response) => {
    try {
        const stats = await statisticsService.getAllStatistics();
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: "Cannot retrieve statistics", error });
    }
};
