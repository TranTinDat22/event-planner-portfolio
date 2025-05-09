import { Router } from "express";
import {
  getSettingsController,
  updateMaxEventsPerUserController,
  updateMaxInvitationsPerEventController,
  updateAllowPublicEventsController,
  updateAllowPrivateEventsController,
} from "@/controllers/setting.controller";

const router = Router();

router.get("/", getSettingsController);
router.put("/max-events", updateMaxEventsPerUserController);
router.put("/max-invitations", updateMaxInvitationsPerEventController);
router.put("/allow-public", updateAllowPublicEventsController);
router.put("/allow-private", updateAllowPrivateEventsController);

export default router;
