import { Router } from "express";
import {
  getSettingsController,
  updateMaxEventsPerUserController,
  updateMaxInvitationsPerEventController,
  updateAllowPublicEventsController,
  updateAllowPrivateEventsController,
  disableAccount,
  enableAccount,
  getDisabledUsers,
} from "@/controllers/settings.controller";

const router = Router();

/**
 * GET /settings
 * Retrieve application settings.
 */
router.get("/", getSettingsController);

/**
 * PUT /settings/max-events
 * Update the maximum number of events per user.
 */
router.put("/max-events", updateMaxEventsPerUserController);

/**
 * PUT /settings/max-invitations
 * Update the maximum number of invitations per event.
 */
router.put("/max-invitations", updateMaxInvitationsPerEventController);

/**
 * PUT /settings/allow-public
 * Update the setting to allow or disallow public events.
 */
router.put("/allow-public", updateAllowPublicEventsController);

/**
 * PUT /settings/allow-private
 * Update the setting to allow or disallow private events.
 */
router.put("/allow-private", updateAllowPrivateEventsController);

/**
 * PATCH /settings/disable-account/:userId
 * Disable a user account by user ID.
 */
router.patch("/disable-account/:userId", disableAccount);

/**
 * PATCH /settings/enable-account/:userId
 * Enable a user account by user ID.
 */
router.patch("/enable-account/:userId", enableAccount);

/**
 * GET /settings/disabled-users
 * Retrieve a list of disabled users.
 */
router.get("/disabled-users", getDisabledUsers);

export default router;