import AppErrorCode from '../constants/appErrorCode';
import { UNAUTHORIZED } from '../constants/http';
import { RequestHandler } from 'express';
import appAssert from '../utils/appAssert';
import { verifyToken, AccessTokenPayload } from '../utils/jwt';
import mongoose from 'mongoose';


// Middleware to authenticate the user check the user's access token
const authenticate: RequestHandler = (req, res, next) => {
  /* Check if the access token is present in the cookies
  and verify it using the JWT utility function. */
  const accessToken = req.cookies.accessToken as string | undefined;
  appAssert(
    accessToken,
    UNAUTHORIZED,
    'Unauthorized user',
    AppErrorCode.InvalidAccessToken
  );

  const { error, payload } = verifyToken<AccessTokenPayload>(accessToken);
  appAssert(
    payload,
    UNAUTHORIZED,
    error === 'jwt expired' ? 'Token expired' : 'Invalid token',
    AppErrorCode.InvalidAccessToken
  );

  // Add explicit cast to help TS narrow
  const { userId, sessionId } = payload as AccessTokenPayload;

  // Assign payload userId and sessionId to the request object
  req.userId = userId as mongoose.Types.ObjectId;
  req.sessionId = sessionId as mongoose.Types.ObjectId;
  next();
};

export default authenticate;
