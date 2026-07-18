/**
 * Request Logger Middleware
 *
 * Logs incoming requests and outgoing responses for debugging and monitoring.
 * Tracks request duration and status codes.
 */
import { ExecutionContext } from '@nitrostack/core';
export interface RequestLog {
    timestamp: string;
    method?: string;
    path?: string;
    duration: number;
    statusCode?: number;
    userId?: string;
}
/**
 * Log tool/resource execution
 */
export declare function logToolExecution(ctx: ExecutionContext, toolName: string, startTime: number, params?: Record<string, any>): void;
/**
 * Log resource access
 */
export declare function logResourceAccess(ctx: ExecutionContext, resourceName: string, startTime: number): void;
/**
 * Log database operation
 */
export declare function logDatabaseOperation(ctx: ExecutionContext, operation: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE', table: string, duration: number): void;
//# sourceMappingURL=requestLogger.d.ts.map