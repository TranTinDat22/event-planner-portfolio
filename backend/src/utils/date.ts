/**
 * Utility functions and constants for date calculations.
 */

/** Number of milliseconds in one day */
export const ONE_DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Returns a Date object representing one year from the current time.
 */
export const getOneYearFromNow = (): Date => {
    return new Date(Date.now() + 365 * ONE_DAY_MS);
};

/**
 * Returns a Date object representing thirty days from the current time.
 */
export const getThirtyDaysFromNow = (): Date => {
    return new Date(Date.now() + 30 * ONE_DAY_MS);
};

/**
 * Returns a Date object representing fifteen minutes from the current time.
 */
export const getFifteenMinutesFromNow = (): Date => {
    return new Date(Date.now() + 15 * 60 * 1000);
};
