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
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate date format (ISO 8601)
 */
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Validate latitude coordinate
 */
export function isValidLatitude(lat: number): boolean {
  return lat >= -90 && lat <= 90;
}

/**
 * Validate longitude coordinate
 */
export function isValidLongitude(lon: number): boolean {
  return lon >= -180 && lon <= 180;
}

/**
 * Validate soil condition value
 */
export function isValidSoilCondition(condition: string): boolean {
  const validConditions = ['poor', 'fair', 'good', 'excellent'];
  return validConditions.includes(condition.toLowerCase());
}

/**
 * Validate crop type
 */
export function isValidCropType(cropType: string): boolean {
  const validCrops = ['wheat', 'corn', 'rice', 'soybean', 'barley', 'oats', 'other'];
  return validCrops.includes(cropType.toLowerCase());
}

/**
 * Zod schema for pagination parameters
 */
export const PaginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
});

/**
 * Zod schema for date range
 */
export const DateRangeSchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

/**
 * Zod schema for geographic coordinates
 */
export const CoordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});
