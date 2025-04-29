import { RequestHandler } from "express";
// import DiscussionModel from "../models/discussion.model"; // or wherever you store discussion
// import EventModel from "../models/event.model"; // assuming discussions belong to events
import { FORBIDDEN, NOT_FOUND } from "../constants/http";
import AppErrorCode from "../constants/appErrorCode";
import appAssert from "../utils/appAssert";

const authorizeDiscussionAccess: RequestHandler = async (req, res, next) => {
  const userId = req.userId;
  const discussionId = req.params.discussionId;

  // 2. Get the event from the discussion
//   const event = await EventModel.findOne({ eventId: DiscussionModel.eventId });
  appAssert(event, NOT_FOUND, "Event not found", AppErrorCode.ResourceNotFound);

  // 3. Check if user is a member of the event
//   const isMember = event.members.includes(userId.toString());
//   appAssert(
//     isMember,
//     FORBIDDEN,
//     "You do not have access to this discussion",
//     AppErrorCode.Forbidden
//   );

//   // 1. Find the discussion
//   const discussion = await DiscussionModel.findOne({ discussionId });
//   appAssert(
//     discussion,
//     NOT_FOUND,
//     "Discussion not found",
//     AppErrorCode.ResourceNotFound
//   );

  next();
};

export default authorizeDiscussionAccess;
