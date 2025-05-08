import express from "express";
import * as groupCtrl from "@/controllers/group.controller";

const router = express.Router();

router.post("/", groupCtrl.createGroupController);
router.post("/add-user", groupCtrl.addUserToGroupController);
router.get("/:eventId", groupCtrl.getUsersByEventController);
router.post("/remove-user", groupCtrl.removeUserFromGroupController);
router.delete("/:eventId", groupCtrl.deleteGroupController); 

router.get('/users/:userId/events-from-groups', groupCtrl.getEventsForUserController);


export default router;
