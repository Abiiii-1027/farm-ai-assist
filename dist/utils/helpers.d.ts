/**
 * Helper Utilities
 *
 * Common utility functions for data transformation, formatting, and calculations.
 */
/**
 * Format date to ISO string
 */
export declare function formatDate(date: Date): string;
/**
 * Parse ISO date string to Date object
 */
export declare function parseDate(dateString: string): Date;
/**
 * Calculate days between two dates
 */
export declare function daysBetween(startDate: Date, endDate: Date): number;
/**
 * Generate unique ID
 */
export declare function generateId(prefix?: string): string;
/**
 * Capitalize first letter of string
 */
export declare function capitalize(str: string): string;
/**
 * Convert temperature from Celsius to Fahrenheit
 */
export declare function celsiusToFahrenheit(celsius: number): number;
/**
 * Convert temperature from Fahrenheit to Celsius
 */
export declare function fahrenheitToCelsius(fahrenheit: number): number;
/**
 * Round number to specified decimal places
 */
export declare function roundTo(value: number, decimals?: number): number;
/**
 * Merge objects deeply
 */
export declare function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T;
/**
 * Omit specified keys from object
 */
export declare function omit<T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>;
/**
 * Pick specified keys from object
 */
export declare function pick<T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>;
//# sourceMappingURL=helpers.d.ts.map