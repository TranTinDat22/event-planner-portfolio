import { AxiosError } from 'axios';

// Interface for Zod validation errors returned from backend
interface ZodFormattedError {
  message: string;
}

// Interface for structured errors returned from backend
interface StructuredError {
  errorCode?: string;
  message?: string;
  errors?: ZodFormattedError[];
}

// Interface for the error object returned by this handler
interface HandledError {
  message: string;
  isHandled: boolean;
}

// Local mapping of backend error codes to user-friendly frontend messages
const errorCodeMessages: Record<string, string> = {
  InvalidAccessToken: 'Your session has expired. Please log in again.',
  InvalidRefreshToken: 'Refresh token is invalid. Please log in again.',
  UNAUTHORIZED: 'You are not authorized.',
  AUTH_INVALID_CREDENTIALS: 'Invalid email or password.',
  AUTH_USER_NOT_FOUND: 'User not found.',
  BadRequest: 'Invalid request.',
  ResourceNotFound: 'The requested resource could not be found.',
  Forbidden: 'You do not have access to this resource.',
};

/**
 * Handles errors thrown by Axios requests and maps them to user-friendly messages.
 * @param err - The error object thrown by Axios or other sources.
 * @returns An object containing a message and a flag indicating if the error was handled.
 */
const handleAxiosError = (err: unknown): HandledError => {
  console.error('Received error in handleAxiosError:', err);

  // Check if error is an AxiosError with a response
  if ((err as AxiosError)?.isAxiosError && (err as AxiosError).response) {
    const axiosError = err as AxiosError;
    const data = axiosError.response?.data as StructuredError;

    // Handle Zod validation error format (array of errors)
    if (Array.isArray(data?.errors)) {
      return {
        message: data.errors.map((e) => e.message).join('\n'),
        isHandled: true,
      };
    }

    // Handle known backend error codes
    if (data?.errorCode && errorCodeMessages[data.errorCode]) {
      return {
        message: errorCodeMessages[data.errorCode],
        isHandled: true,
      };
    }

    // Fallback to generic message from backend if available
    if (data?.message) {
      return {
        message: data.message,
        isHandled: true,
      };
    }

    // Final fallback for unrecognized Axios errors
    return {
      message: 'Something went wrong. Please try again.',
      isHandled: true,
    };
  }

  // Handle non-Axios errors with a message property
  if ((err as Error)?.message) {
    return {
      message: (err as Error).message,
      isHandled: true,
    };
  }

  // Fallback for completely unknown errors
  return {
    message: 'An unknown error occurred.',
    isHandled: false,
  };
};

export default handleAxiosError;
