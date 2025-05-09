import { Request, Response } from "express";
import SettingService from "@/services/setting.service";

export const getSettingsController = async (_req: Request, res: Response) => {
  const settings = await SettingService.getSettings();
  res.status(200).json(settings);
};

export const updateMaxEventsPerUserController = async (req: Request, res: Response) => {
  const { value } = req.body;
  const updated = await SettingService.updateMaxEventsPerUser(value);
  res.status(200).json(updated);
};

export const updateMaxInvitationsPerEventController = async (req: Request, res: Response) => {
  const { value } = req.body;
  const updated = await SettingService.updateMaxInvitationsPerEvent(value);
  res.status(200).json(updated);
};

export const updateAllowPublicEventsController = async (req: Request, res: Response) => {
  const { value } = req.body;
  const updated = await SettingService.updateAllowPublicEvents(value);
  res.status(200).json(updated);
};

export const updateAllowPrivateEventsController = async (req: Request, res: Response) => {
  const { value } = req.body;
  const updated = await SettingService.updateAllowPrivateEvents(value);
  res.status(200).json(updated);
};
