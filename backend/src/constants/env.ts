/**
 * Utility function to retrieve environment variables with optional default values.
 * Throws an error if the variable is missing and no default is provided.
 *
 * @param key - The environment variable key.
 * @param defaultValue - The default value if the environment variable is not set.
 * @returns The value of the environment variable or the default value.
 */
const getEnv = (key: string, defaultValue?: string): string => {
    const value = process.env[key] ?? defaultValue;

    if (value === undefined || value === "") {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return value;
};

// Application environment (e.g., development, production)
export const NODE_ENV = getEnv("NODE_ENV", "development");

// Server port
export const PORT = getEnv("PORT", "4000");

// MongoDB connection URI
export const MONGO_URI = getEnv("MONGO_URI");

// Application origin URL
export const APP_ORIGIN = getEnv("APP_ORIGIN", "http://localhost:4000/api");

// JWT secrets
export const JWT_SECRET = getEnv("JWT_SECRET");
export const JWT_REFRESH_SECRET = getEnv("JWT_REFRESH_SECRET");

// Email sender address
export const EMAIL_SENDER = getEnv("EMAIL_SENDER");

// Resend API key for email service
export const RESEND_API_KEY = getEnv("RESEND_API_KEY");
