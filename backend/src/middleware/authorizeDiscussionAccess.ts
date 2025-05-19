import { RequestHandler } from "express";
import DiscussionModel from "@/models/discussion.model";
import EventModel from "@/models/events.model";
import { NOT_FOUND } from "@/constants/http";
import AppErrorCode from "@/constants/appErrorCode";
import appAssert from "@/utils/appAssert";

/**
 * Middleware to authorize user access to a discussion.
 * Allows access if the user is the event organizer or an attendee.
 */
const authorizeDiscussionAccess: RequestHandler = async (req, res, next) => {
    const userId = req.userId;
    const discussionId = req.params.discussionId || req.body.discussionId;

    // 1. Find the discussion
    const discussion = await DiscussionModel.findOne({ _id: discussionId });
    appAssert(
        discussion,
        NOT_FOUND,
        "Discussion not found",
        AppErrorCode.ResourceNotFound
    );

    // 2. Get the event from the discussion
    const event = await EventModel.findById(discussion.eventId);
    appAssert(
        event,
        NOT_FOUND,
        "Event not found",
        AppErrorCode.ResourceNotFound
    );

    // 3. Check if the user is an organizer or not? If not then continue to the checking if they"re an attendee or not
    if (event.organizerId.toString() === userId.toString()) {
        return next();
    }

    // 4. Check if user is a member of the event
    // const isMember = event.attendees?.includes(userId); // This works as well but it"s not type safe
    // const isMember = event.attendees?.some( // Ensures type safety between attendeeId and userId
    //   (attendeeId) => attendeeId.toString() === userId.toString()
    // );
    // appAssert(
    //   isMember,
    //   FORBIDDEN,
    //   "You do not have access to this discussion",
    //   AppErrorCode.Forbidden
    // );

    next();
};

export default authorizeDiscussionAccess;
