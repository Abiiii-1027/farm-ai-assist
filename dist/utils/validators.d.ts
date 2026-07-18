/**
 * Validation Utilities
 *
 * Centralized validation functions for common data types and business logic.
 * Uses Zod for schema validation.
 */
import { z } from 'zod';
/**
 * Validate email format
 */
export declare function isValidEmail(email: string): boolean;
/**
 * Validate date format (ISO 8601)
 */
export declare function isValidDate(dateString: string): boolean;
/**
 * Validate latitude coordinate
 */
export declare function isValidLatitude(lat: number): boolean;
/**
 * Validate longitude coordinate
 */
export declare function isValidLongitude(lon: number): boolean;
/**
 * Validate soil condition value
 */
export declare function isValidSoilCondition(condition: string): boolean;
/**
 * Validate crop type
 */
export declare function isValidCropType(cropType: string): boolean;
/**
 * Zod schema for pagination parameters
 */
export declare const PaginationSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
}, {
    page?: number | undefined;
    limit?: number | undefined;
}>;
/**
 * Zod schema for date range
 */
export declare const DateRangeSchema: z.ZodObject<{
    startDate: z.ZodString;
    endDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    startDate: string;
    endDate: string;
}, {
    startDate: string;
    endDate: string;
}>;
/**
 * Zod schema for geographic coordinates
 */
export declare const CoordinatesSchema: z.ZodObject<{
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    latitude: number;
    longitude: number;
}, {
    latitude: number;
    longitude: number;
}>;
//# sourceMappingURL=validators.d.ts.map