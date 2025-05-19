import jwt, { JwtPayload, SignOptions, VerifyOptions } from "jsonwebtoken";
import { JWT_REFRESH_SECRET, JWT_SECRET } from "@/constants/env";

/**
 * Payload for access tokens.
 */
export type AccessTokenPayload = {
    userId: string;
    sessionId: string;
};

/**
 * Payload for refresh tokens.
 */
export type RefreshTokenPayload = {
    sessionId: string;
};

/**
 * Payload for reset password tokens.
 */
export type ResetTokenPayload = {
    userId: string;
};

/**
 * Default JWT sign options.
 */
const DEFAULT_SIGN_OPTIONS: SignOptions = {
    audience: ["user"],
};

/**
 * Sign options with secret included.
 */
type SignOptionsWithSecret = SignOptions & {
    secret: string;
};

/**
 * Access token sign options.
 */
export const ACCESS_TOKEN_SIGN_OPTIONS: SignOptionsWithSecret = {
    expiresIn: "15m",
    secret: JWT_SECRET,
};

/**
 * Refresh token sign options.
 */
export const REFRESH_TOKEN_SIGN_OPTIONS: SignOptionsWithSecret = {
    expiresIn: "30d",
    secret: JWT_REFRESH_SECRET,
};

/**
 * Signs a JWT token with the given payload and options.
 * @param payload - The payload to sign.
 * @param options - Optional sign options (defaults to access token options).
 * @returns The signed JWT token.
 */
export const signToken = (
    payload: AccessTokenPayload | RefreshTokenPayload,
    options?: SignOptionsWithSecret // <=== Pass in options
) => {
    const { secret, ...signOpt } = options || ACCESS_TOKEN_SIGN_OPTIONS;
    return jwt.sign(payload, secret, {
        ...DEFAULT_SIGN_OPTIONS, // Defaults for audiences and expiration
        ...signOpt, // Only if we pass options into the token (for admins for example), only then signOptions will be used
    });
};

/**
 * Verifies a JWT token and returns the payload or error.
 * @param token - The JWT token to verify.
 * @param options - Optional verify options (defaults to JWT_SECRET).
 * @returns An object with either the payload or an error message.
 */
export const verifyToken = <TPayload extends object = AccessTokenPayload>(
    token: string,
    options: VerifyOptions & { secret?: string } = {}
): { payload?: TPayload; error?: string } => {
    const { secret = JWT_SECRET, ...verifyOpts } = options;
    try {
        const payload = jwt.verify(token, secret, {
            ...DEFAULT_SIGN_OPTIONS,
            ...verifyOpts,
        }) as TPayload;
        return { payload };
    } catch (error: any) {
        return { error: error.message };
    }
};

/**
 * Generates a reset password token for the given user ID.
 * @param userId - The user ID to include in the token.
 * @returns The signed reset password JWT token.
 */
export const generateResetToken = (userId: string): string => {
    const payload: ResetTokenPayload = { userId };
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: "10m",
        audience: ["password-reset"],
    });
};

/**
 * Verifies a reset password token and returns the user ID or error.
 * @param token - The reset password JWT token to verify.
 * @returns An object with either the userId or an error message.
 */
export const verifyResetToken = (
    token: string
): { userId?: string; error?: string } => {
    try {
        const payload = jwt.verify(token, JWT_SECRET, {
            audience: ["password-reset"],
        }) as ResetTokenPayload;

        if (!payload.userId || typeof payload.userId !== "string") {
            throw new Error("Invalid token payload");
        }

        return { userId: payload.userId };
    } catch (error: any) {
        return { error: error.message };
    }
};
