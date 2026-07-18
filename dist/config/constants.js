/**
 * Application Constants
 *
 * Centralized constants for the FarmAssist AI application.
 * Includes database table names, API endpoints, and business logic constants.
 */
// Database Table Names
export const DATABASE_TABLES = {
    FARMS: 'farms',
    CROPS: 'crops',
    SOIL_DATA: 'soil_data',
    WEATHER_LOGS: 'weather_logs',
    OBSERVATIONS: 'observations',
};
// API Response Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
};
// Error Messages
export const ERROR_MESSAGES = {
    INTERNAL_SERVER_ERROR: 'An internal server error occurred',
    DATABASE_ERROR: 'Database operation failed',
    VALIDATION_ERROR: 'Validation failed',
    NOT_FOUND: 'Resource not found',
    UNAUTHORIZED: 'Unauthorized access',
    INVALID_REQUEST: 'Invalid request parameters',
};
// Pagination
export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
};
// Cache TTL (in seconds)
export const CACHE_TTL = {
    SHORT: 300, // 5 minutes
    MEDIUM: 1800, // 30 minutes
    LONG: 3600, // 1 hour
    VERY_LONG: 86400, // 24 hours
};
//# sourceMappingURL=constants.js.map