import { z } from 'zod';
import { NOT_FOUND, OK } from '../constants/http';
import SessionModel from '../models/session.model';
import catchErrors from '../utils/catchErrors';
import appAssert from '../utils/appAssert';

// Get sessions for the logged-in user
// This function retrieves all active sessions for the user
export const getSessionsHandler = catchErrors(async (req, res) => {
  console.log(req.userId, req.sessionId); // Print user and session IDs for debugging

  // Get the session using the userId from the request
  const sessions = await SessionModel.find(
    {
      userId: req.userId,
      expiresAt: { $gt: Date.now() },
    },
    {
      _id: 1,
      userAgent: 1,
      createdAt: 1,
    },
    {
      sort: { createdAt: -1 },
    }
  );

  // Return the status OK and the sessions
  // If no sessions are found, return an empty array
  return res.status(OK).json(
    // mark the current session
    sessions.map((session) => ({
      ...session.toObject(),
    }))
  );
});

// Delete a session by ID
export const deleteSessionHandler = catchErrors(async (req, res) => {
  const sessionId = z.string().parse(req.params.id);
  const deleted = await SessionModel.findOneAndDelete({
    _id: sessionId,
    userId: req.userId,
  });
  appAssert(deleted, NOT_FOUND, 'Session not found');
  return res.status(OK).json({ message: 'Session removed' });
});
