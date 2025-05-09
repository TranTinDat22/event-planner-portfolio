// utils/handleAxiosError.ts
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

const handleAxiosError = (err: unknown): HandledError => {
  // Case 1: AxiosError with response
  if ((err as AxiosError)?.isAxiosError && (err as AxiosError).response) {
    const data = (err as AxiosError).response?.data as StructuredError;

    if (Array.isArray(data?.errors)) {
      return {
        message: data.errors.map((e) => e.message).join('\n'),
        isHandled: true,
      };
    }

    return {
      message:
        data?.errorCode || data?.message || 'Login failed. Please try again.',
      isHandled: true,
    };
  }

  // Case 2: AxiosError without response or a thrown object with a message
  if ((err as Error)?.message) {
    return {
      message: (err as Error).message,
      isHandled: true,
    };
  }

  // Unknown
  return {
    message: 'An unknown error occurred. Please try again.',
    isHandled: false,
  };
};

export default handleAxiosError;
