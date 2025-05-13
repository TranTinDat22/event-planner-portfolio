import { AxiosError } from 'axios';

interface ZodFormattedError {
  message: string;
}

interface StructuredError {
  errorCode?: string;
  message?: string;
  errors?: ZodFormattedError[];
}

interface HandledError {
  message: string;
  isHandled: boolean;
}

// Local mapping of backend error codes to frontend messages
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

const handleAxiosError = (err: unknown): HandledError => {
  console.error('Received error in handleAxiosError:', err);

  if ((err as AxiosError)?.isAxiosError && (err as AxiosError).response) {
    const axiosError = err as AxiosError;
    const data = axiosError.response?.data as StructuredError;

    // Handle Zod validation error format
    if (Array.isArray(data?.errors)) {
      return {
        message: data.errors.map((e) => e.message).join('\n'),
        isHandled: true,
      };
    }

    // Handle known AppErrorCodes
    if (data?.errorCode && errorCodeMessages[data.errorCode]) {

      return {
        message: errorCodeMessages[data.errorCode],
        isHandled: true,
      };
    }

    // Fall back to generic message if available
    if (data?.message) {
      return {
        message: data.message,
        isHandled: true,
      };
    }

    // Final fallback
    return {
      message: 'Something went wrong. Please try again.',
      isHandled: true,
    };
  }

  // Non-Axios error with message
  if ((err as Error)?.message) {
    return {
      message: (err as Error).message,
      isHandled: true,
    };
  }

  return {
    message: 'An unknown error occurred.',
    isHandled: false,
  };
};

export default handleAxiosError;
