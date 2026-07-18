/**
 * Helper Utilities
 *
 * Common utility functions for data transformation, formatting, and calculations.
 */
/**
 * Format date to ISO string
 */
export function formatDate(date) {
    return date.toISOString();
}
/**
 * Parse ISO date string to Date object
 */
export function parseDate(dateString) {
    return new Date(dateString);
}
/**
 * Calculate days between two dates
 */
export function daysBetween(startDate, endDate) {
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.floor((endDate.getTime() - startDate.getTime()) / msPerDay);
}
/**
 * Generate unique ID
 */
export function generateId(prefix = '') {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`;
}
/**
 * Capitalize first letter of string
 */
export function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
/**
 * Convert temperature from Celsius to Fahrenheit
 */
export function celsiusToFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
}
/**
 * Convert temperature from Fahrenheit to Celsius
 */
export function fahrenheitToCelsius(fahrenheit) {
    return ((fahrenheit - 32) * 5) / 9;
}
/**
 * Round number to specified decimal places
 */
export function roundTo(value, decimals = 2) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
/**
 * Merge objects deeply
 */
export function deepMerge(target, source) {
    const result = { ...target };
    for (const key in source) {
        if (source.hasOwnProperty(key)) {
            const sourceValue = source[key];
            const targetValue = result[key];
            if (sourceValue &&
                typeof sourceValue === 'object' &&
                !Array.isArray(sourceValue) &&
                targetValue &&
                typeof targetValue === 'object' &&
                !Array.isArray(targetValue)) {
                result[key] = deepMerge(targetValue, sourceValue);
            }
            else {
                result[key] = sourceValue;
            }
        }
    }
    return result;
}
/**
 * Omit specified keys from object
 */
export function omit(obj, keys) {
    const result = { ...obj };
    keys.forEach((key) => {
        delete result[key];
    });
    return result;
}
/**
 * Pick specified keys from object
 */
export function pick(obj, keys) {
    const result = {};
    keys.forEach((key) => {
        result[key] = obj[key];
    });
    return result;
}
//# sourceMappingURL=helpers.js.map