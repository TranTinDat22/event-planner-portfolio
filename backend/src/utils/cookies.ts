import { CookieOptions, Response } from "express";
import { getFifteenMinutesFromNow, getThirtyDaysFromNow } from "@/utils/date";
import { OK } from "@/constants/http";
import { NODE_ENV } from "@/constants/env";

// Path for refresh token cookie
export const REFRESH_TOKEN_PATH = "/api/auth/refresh";

// Use secure cookies unless in development
const isSecure = NODE_ENV !== "development";

// Default cookie options for authentication cookies
const defaultCookieOptions: CookieOptions = {
    httpOnly: true,
    secure: isSecure,
    sameSite: "strict", // Use 'strict' if frontend/backend are same origin
};

/**
 * Returns cookie options for the access token.
 */
export const getAccessTokenCookieOptions = (): CookieOptions => ({
    ...defaultCookieOptions,
    expires: getFifteenMinutesFromNow(),
});

/**
 * Returns cookie options for the refresh token.
 */
export const getRefreshTokenCookieOptions = (): CookieOptions => ({
    ...defaultCookieOptions,
    expires: getThirtyDaysFromNow(),
    path: REFRESH_TOKEN_PATH,
});

interface SetAuthCookiesParams {
    res: Response;
    accessToken: string;
    refreshToken: string;
}

/**
 * Sets the access and refresh token cookies on the response.
 */
export const setAuthCookies = ({
    res,
    accessToken,
    refreshToken,
}: SetAuthCookiesParams): Response => {
    return res
        .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
        .cookie("refreshToken", refreshToken, getRefreshTokenCookieOptions());
};

/**
 * Clears the authentication cookies and sends a logout response.
 */
export const clearAuthCookies = (res: Response): Response => {
    return res
        .clearCookie("accessToken")
        .clearCookie("refreshToken", { path: REFRESH_TOKEN_PATH })
        .status(OK)
        .json({ message: "Logout successful" });
};
