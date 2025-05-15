import { RequestHandler } from 'express';
import DiscussionModel from '@/models/discussion.model';
import EventModel from '@/models/events.model';
import { FORBIDDEN, NOT_FOUND } from '@/constants/http';
import AppErrorCode from '@/constants/appErrorCode';
import appAssert from '@/utils/appAssert';

/**
 * Middleware to authorize user access to a discussion.
 * Allows access if the user is the event organizer or an attendee.
 */
const authorizeDiscussionAccess: RequestHandler = async (req, res, next) => {
  const userId = req.userId;
  const discussionId = req.params.discussionId || req.body.discussionId;

  // Find the discussion by ID
  const discussion = await DiscussionModel.findOne({ _id: discussionId });
  appAssert(
    discussion,
    NOT_FOUND,
    'Discussion not found',
    AppErrorCode.ResourceNotFound
  );

  // Retrieve the associated event
  const event = await EventModel.findById(discussion.event_id);
  appAssert(
    event,
    NOT_FOUND,
    'Event not found',
    AppErrorCode.ResourceNotFound
  );

  // Allow if user is the organizer
  if (event.organizer_id.toString() === userId.toString()) {
    return next();
  }

  // Allow if user is an attendee
  const isAttendee = event.attendees?.some(
    (attendeeId) => attendeeId.toString() === userId.toString()
  );
  appAssert(
    isAttendee,
    FORBIDDEN,
    'You do not have access to this discussion',
    AppErrorCode.Forbidden
  );

  next();
};

export default authorizeDiscussionAccess;
