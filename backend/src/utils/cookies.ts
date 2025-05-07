import { CookieOptions, Response } from "express";
import { fifteenMinutesFromNow, thirtyDaysFromNow } from "@/utils/date";
import { OK } from "@/constants/http";
import { NODE_ENV } from "@/constants/env";

export const REFRESH_PATH = "/api/auth/refresh";
const secure = NODE_ENV !== "development";

const defaults: CookieOptions = {
    sameSite: "none",
    httpOnly: true,
    secure: true,
};

export const getAccessTokenCookieOptions = (): CookieOptions => ({
    ...defaults,
    expires: fifteenMinutesFromNow(),
    sameSite: "none",
});

export const getRefreshTokenCookieOptions = (): CookieOptions => ({
    ...defaults,
    expires: thirtyDaysFromNow(),
    path: REFRESH_PATH,
    sameSite: "none",
});

type setCookiesParams = {
    res: Response;
    accessToken: string;
    refreshToken: string;
};

export const setAuthCookies = ({
    res,
    accessToken,
    refreshToken,
}: setCookiesParams) => {
    return res
        .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
        .cookie("refreshToken", refreshToken, getRefreshTokenCookieOptions());
};

export const clearAuthCookies = (res: Response) => {
    return res
        .clearCookie("accessToken")
        .clearCookie("refreshToken", {
            path: REFRESH_PATH,
        })
        .status(OK)
        .json({ message: "Logout successful" });
};
