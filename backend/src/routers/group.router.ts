import express from "express";
import * as groupCtrl from "@/controllers/group.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

router.post("/", authenticate, groupCtrl.createGroupController);
router.post("/add-user", authenticate, groupCtrl.addUserToGroupController);
router.get("/:eventId", groupCtrl.getUsersByEventController);
router.post("/remove-user", authenticate, groupCtrl.removeUserFromGroupController);
router.delete("/event/:eventId", authenticate, groupCtrl.deleteGroupController); 

router.get('/users/:userId/events-from-groups', groupCtrl.getEventsForUserController);


export default router;
