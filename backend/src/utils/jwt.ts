import { sessionModel } from '../models/session.model';
import { userModel } from '../models/users.model';
import jwt, { JwtPayload, SignOptions, VerifyOptions } from 'jsonwebtoken';
import { JWT_REFRESH_SECRET, JWT_SECRET } from '../constants/env';

// Refresh token payload that is needed to create a refresh token for the user
export type RefreshTokenPayload = {
  sessionId: sessionModel['_id'];
};

// Access token payload that is needed to create an access token for the user
export type AccessTokenPayload = {
  userId: userModel['_id'];
  sessionId: sessionModel['_id'];
};

// Reset Token payload is needed to check the reset token validity when it is sent to the user
export type ResetTokenPayload = {
  userId: userModel['_id'];
};

// Default sign options for JWT tokens
const defaults: SignOptions = {
  audience: ['user'],
};

// Sign options with JWT secrets
type SignOptionsAndSecret = SignOptions & {
  secret: string;
};

// Sign options for JWT tokens
export const accessTokenSignOptions: SignOptionsAndSecret = {
  expiresIn: '15m',
  secret: JWT_SECRET,
};

export const refreshTokenSignOptions: SignOptionsAndSecret = {
  expiresIn: '30d',
  secret: JWT_REFRESH_SECRET,
};

// Assign the tokens
export const signToken = (
  payload: AccessTokenPayload | RefreshTokenPayload,
  options?: SignOptionsAndSecret // <=== Pass in options
) => {
  const { secret, ...signOpt } = options || accessTokenSignOptions;
  return jwt.sign(payload, secret, {
    ...defaults, // Defaults for audiences and expiration
    ...signOpt, // Only if we pass options into the token (for admins for example), only then signOptions will be used
  });
};

// Verify the payload in order to reset the access token
export const verifyToken = <TPayload extends object = AccessTokenPayload>(
  token: string,
  options?: VerifyOptions & { secret: string }
) => {
  const { secret = JWT_SECRET, ...verifyOpt } = options || {};

  try {
    const payload = jwt.verify(token, secret, {
      ...defaults,
      ...verifyOpt,
    }) as TPayload;
    return {
      payload,
    };
  } catch (error: any) {
    return {
      error: error.message
    };
  }
};

// RESET PASSWORD TOKEN
// Generate a Reset password token
export const generateResetToken = (userId: string): string => {
  const payload = { userId } as ResetTokenPayload;
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '10m',
    audience: ['password-reset'],
  });
};

// Verify the reset password token
export const verifyResetToken = (token: string) => {
  try{
    const payload = jwt.verify(token, JWT_SECRET, {
      audience: ['password-reset'],
    }) as ResetTokenPayload;

    // Type narrowing - check if the payload is valid with a user ID
    if(!payload.userId || typeof payload.userId !== 'string'){
      throw new Error('Invalid token payload');
    }

    return{
      userId: payload.userId
    }

  } catch (error: any){
    return {
      error: error.message
    };
  }
  
}