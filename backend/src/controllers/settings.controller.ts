import { Request, Response } from "express";
import SettingService from "@/services/settings.service";
import { OK } from "@/constants/http";

export const getSettingsController = async (_req: Request, res: Response) => {
    const settings = await SettingService.getSettings();
    res.status(OK).json(settings);
};

export const updateMaxEventsPerUserController = async (
    req: Request,
    res: Response
) => {
    const { value } = req.body;
    const updated = await SettingService.updateMaxEventsPerUser(value);
    res.status(OK).json(updated);
};

export const updateMaxInvitationsPerEventController = async (
    req: Request,
    res: Response
) => {
    const { value } = req.body;
    const updated = await SettingService.updateMaxInvitationsPerEvent(value);
    res.status(OK).json(updated);
};

export const updateAllowPublicEventsController = async (
    req: Request,
    res: Response
) => {
    const { value } = req.body;
    const updated = await SettingService.updateAllowPublicEvents(value);
    res.status(OK).json(updated);
};

export const updateAllowPrivateEventsController = async (
    req: Request,
    res: Response
) => {
    const { value } = req.body;
    const updated = await SettingService.updateAllowPrivateEvents(value);
    res.status(OK).json(updated);
};

export const disableAccount = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const updated = await SettingService.disableAccount(userId);
    res.json({ message: `User ${userId} disabled`, setting: updated });
};

export const enableAccount = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const updated = await SettingService.enableAccount(userId);
    res.json({ message: `User ${userId} enabled`, setting: updated });
};

export const getDisabledUsers = async (req: Request, res: Response) => {
    const setting = await SettingService.getSettings();
    res.json({ disabledAccounts: setting.disabledAccounts });
};
