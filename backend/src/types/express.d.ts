import mongoose from 'mongoose';
import { UserModel } from '@/models/users.model';

/**
 * Extends Express Request interface to include custom properties
 * for authenticated user and session management.
 */
declare global {
  namespace Express {
    interface Request {
      /**
       * MongoDB ObjectId of the authenticated user.
       */
      userId: mongoose.Types.ObjectId;

      /**
       * MongoDB ObjectId of the current session.
       */
      sessionId: mongoose.Types.ObjectId;

      /**
       * Optional user model instance attached to the request.
       */
      user?: UserModel;
    }
  }
}

export {};
