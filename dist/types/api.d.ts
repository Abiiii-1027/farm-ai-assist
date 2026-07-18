/**
 * API Type Definitions
 *
 * Types for API requests, responses, and data contracts.
 */
/**
 * Generic API Response wrapper
 */
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: {
        code: string;
        message: string;
        details?: Record<string, any>;
    };
    timestamp: string;
}
/**
 * Paginated API Response
 */
export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    timestamp: string;
}
/**
 * API Request metadata
 */
export interface RequestMetadata {
    userId?: string;
    requestId: string;
    timestamp: string;
    userAgent?: string;
}
/**
 * Health check response
 */
export interface HealthCheckResponse {
    status: 'healthy' | 'degraded' | 'unhealthy';
    timestamp: string;
    uptime: number;
    services: {
        database: 'up' | 'down';
        cache?: 'up' | 'down';
    };
}
//# sourceMappingURL=api.d.ts.map