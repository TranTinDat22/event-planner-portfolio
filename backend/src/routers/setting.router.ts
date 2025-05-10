import { Router } from "express";
import {
  getSettingsController,
  updateMaxEventsPerUserController,
  updateMaxInvitationsPerEventController,
  updateAllowPublicEventsController,
  updateAllowPrivateEventsController, 
  disableAccount, 
  enableAccount,
} from "@/controllers/setting.controller";

const router = Router();

router.get("/", getSettingsController);
router.put("/max-events", updateMaxEventsPerUserController);
router.put("/max-invitations", updateMaxInvitationsPerEventController);
router.put("/allow-public", updateAllowPublicEventsController);
router.put("/allow-private", updateAllowPrivateEventsController); 
router.patch("/disable-account/:userId", disableAccount);
router.patch("/enable-account/:userId", enableAccount);


export default router;
