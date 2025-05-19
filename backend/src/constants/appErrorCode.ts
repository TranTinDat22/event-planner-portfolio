/**
 * Enum representing application-specific error codes.
 * Use these codes to standardize error handling across the backend.
 */
const enum AppErrorCode {
    // Invalid tokens
    InvalidAccessToken = "InvalidAccessToken",
    InvalidRefreshToken = "InvalidRefreshToken",
    InvalidSession = "InvalidSession",

    // Authentication errors with user's access and credentials
    UNAUTHORIZED = "UNAUTHORIZED",
    AUTH_INVALID_CREDENTIALS = "AUTH_INVALID_CREDENTIALS",
    AUTH_USER_NOT_FOUND = "AUTH_USER_NOT_FOUND",

    // Request errors
    BadRequest = "BadRequest",
    ResourceNotFound = "ResourceNotFound",
    Forbidden = "Forbidden",
}

export default AppErrorCode;
