/**
 * HTTP status code constants.
 * Use these constants to improve code readability and avoid magic numbers.
 */

// 2xx Success
export const OK = 200;
export const CREATED = 201;
export const NO_CONTENT = 204;

// 4xx Client Errors
export const BAD_REQUEST = 400;
export const UNAUTHORIZED = 401;
export const FORBIDDEN = 403;
export const NOT_FOUND = 404;
export const CONFLICT = 409;
export const UNPROCESSABLE_ENTITY = 422;
export const TOO_MANY_REQUESTS = 429;

// 5xx Server Errors
export const INTERNAL_SERVER_ERROR = 500;
export const SERVICE_UNAVAILABLE = 503;

/**
 * Union type for supported HTTP status codes.
 */
export type HttpStatusCode =
    | typeof OK
    | typeof CREATED
    | typeof NO_CONTENT
    | typeof BAD_REQUEST
    | typeof UNAUTHORIZED
    | typeof FORBIDDEN
    | typeof NOT_FOUND
    | typeof CONFLICT
    | typeof UNPROCESSABLE_ENTITY
    | typeof TOO_MANY_REQUESTS
    | typeof INTERNAL_SERVER_ERROR
    | typeof SERVICE_UNAVAILABLE;
