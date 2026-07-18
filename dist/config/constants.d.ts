/**
 * Application Constants
 *
 * Centralized constants for the FarmAssist AI application.
 * Includes database table names, API endpoints, and business logic constants.
 */
export declare const DATABASE_TABLES: {
    readonly FARMS: "farms";
    readonly CROPS: "crops";
    readonly SOIL_DATA: "soil_data";
    readonly WEATHER_LOGS: "weather_logs";
    readonly OBSERVATIONS: "observations";
};
export declare const HTTP_STATUS: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly NOT_FOUND: 404;
    readonly CONFLICT: 409;
    readonly INTERNAL_SERVER_ERROR: 500;
    readonly SERVICE_UNAVAILABLE: 503;
};
export declare const ERROR_MESSAGES: {
    readonly INTERNAL_SERVER_ERROR: "An internal server error occurred";
    readonly DATABASE_ERROR: "Database operation failed";
    readonly VALIDATION_ERROR: "Validation failed";
    readonly NOT_FOUND: "Resource not found";
    readonly UNAUTHORIZED: "Unauthorized access";
    readonly INVALID_REQUEST: "Invalid request parameters";
};
export declare const PAGINATION: {
    readonly DEFAULT_PAGE: 1;
    readonly DEFAULT_LIMIT: 20;
    readonly MAX_LIMIT: 100;
};
export declare const CACHE_TTL: {
    readonly SHORT: 300;
    readonly MEDIUM: 1800;
    readonly LONG: 3600;
    readonly VERY_LONG: 86400;
};
//# sourceMappingURL=constants.d.ts.map