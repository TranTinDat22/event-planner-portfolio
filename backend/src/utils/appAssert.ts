import AppError from "@/utils/appError";
import { HttpStatusCode } from "@/constants/http";
import AppErrorCode from "@/constants/appErrorCode";

// Define the type for the appAssert function
type AppAssert = (
    condition: any,
    httpStatusCode: HttpStatusCode,
    message: string,
    appErrorCode?: AppErrorCode
) => asserts condition;

/**
 * Throws an AppError if the provided condition is falsy.
 *
 * @param condition - The condition to assert.
 * @param httpStatusCode - The HTTP status code to return with the error.
 * @param message - A descriptive error message.
 * @param appErrorCode - An optional application-specific error code.
 * @throws {AppError} If the condition is falsy.
 */
const appAssert: AppAssert = (
    condition,
    httpStatusCode,
    message,
    appErrorCode
) => {
    if (!condition) throw new AppError(httpStatusCode, message, appErrorCode);
};

export default appAssert;
