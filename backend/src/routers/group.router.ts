import express from "express";
import * as groupController from "@/controllers/eventGroup.controller";
import authenticate from "@/middleware/authenticate";

const router = express.Router();

/**
 * @route   POST /groups/
 * @desc    Create a new group
 * @access  Private
 */
router.post("/", authenticate, groupController.createGroupController);

/**
 * @route   POST /groups/add-user
 * @desc    Add a user to a group
 * @access  Private
 */
router.post(
    "/add-user",
    authenticate,
    groupController.addUserToGroupController
);

/**
 * @route   GET /groups/attendee-status?userId=:userId&eventId=:eventIds
 * @desc    Get attendee status for a user
 * @access  Private
 */
router.post("/attendee-status", groupController.getAttendeeStatusController);

/**
 * @route   GET /groups/:eventId
 * @desc    Get users by event ID
 * @access  Public
 */
router.get("/:eventId", groupController.getUsersByEventController);

/**
 * @route   POST /groups/remove-user
 * @desc    Remove a user from a group
 * @access  Private
 */
router.post(
    "/remove-user",
    authenticate,
    groupController.removeUserFromGroupController
);

/**
 * @route   DELETE /groups/event/:eventId
 * @desc    Delete a group by event ID
 * @access  Private
 */
router.delete(
    "/event/:eventId",
    authenticate,
    groupController.deleteGroupController
);

/**
 * @route   GET /groups/users/:userId/events-from-groups
 * @desc    Get events for a user from groups
 * @access  Public
 */
router.get(
    "/users/:userId/all-events-from-groups",
    groupController.getAllEventsFromGroupsController
);

/**
 * @route   GET /groups/users/:userId/events-from-groups
 * @desc    Get events for a user from groups
 * @access  Public
 */
router.get(
    "/users/:userId/events-from-groups",
    groupController.getEventsForUserController
);

/**
 * @route   GET /groups/events/:userId
 * @desc    Get all events for a user
 * @access  Private
 */
router.get(
    "/events/:userId",
    groupController.getAllEventsForUserController
);

export default router;
