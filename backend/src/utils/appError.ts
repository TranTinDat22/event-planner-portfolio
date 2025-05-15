import AppErrorCode from "@/constants/appErrorCode";
import { HttpStatusCode } from "@/constants/http";

/**
 * Custom error class to represent application-specific errors.
 * Includes an HTTP status code and an optional application-defined error code.
 */
class AppError extends Error {
    public statusCode: HttpStatusCode;
    public errorCode?: AppErrorCode;

    /**
     * Creates an instance of AppError.
     *
     * @param statusCode - HTTP status code associated with the error.
     * @param message - Human-readable error message.
     * @param errorCode - Optional application-specific error code.
     */
    constructor(
        statusCode: HttpStatusCode,
        message: string,
        errorCode?: AppErrorCode
    ) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.errorCode = errorCode;

        // Maintains proper stack trace (only on V8 engines like Node.js)
        if (typeof Error.captureStackTrace === "function") {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export default AppError;
