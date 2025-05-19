/**
 * Formats a duration in milliseconds into a human-readable string.
 * Returns the duration in hours, minutes, or seconds as appropriate.
 *
 * @param ms - The duration in milliseconds.
 * @returns A formatted string representing the duration.
 */
export const formatResponseTime = (ms: number): string => {
    const seconds = ms / 1000;
    const minutes = seconds / 60;
    const hours = minutes / 60;

    if (hours >= 1) {
        return `${hours.toFixed(1)} hours`;
    }
    if (minutes >= 1) {
        return `${minutes.toFixed(1)} minutes`;
    }
    return `${seconds.toFixed(1)} seconds`;
};
