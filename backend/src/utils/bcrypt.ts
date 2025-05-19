import bcrypt from "bcryptjs";

/**
 * Compares a plain text value with a hashed value using bcrypt.
 * @param plainValue - The plain text value to compare.
 * @param hashedValue - The hashed value to compare against.
 * @returns A promise that resolves to true if the values match, false otherwise.
 */
export const compareValues = async (
    plainValue: string,
    hashedValue: string
): Promise<boolean> => {
    try {
        return await bcrypt.compare(plainValue, hashedValue);
    } catch (error) {
        // In case of error (e.g., invalid hash), return false
        return false;
    }
};
