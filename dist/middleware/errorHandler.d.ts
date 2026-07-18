/**
 * Error Handler Middleware
 *
 * Centralized error handling for the FarmAssist AI application.
 * Catches and formats errors for consistent API responses.
 */
import { ExecutionContext } from '@nitrostack/core';
export interface ErrorResponse {
    success: false;
    error: {
        code: string;
        message: string;
        details?: Record<string, any>;
    };
    timestamp: string;
}
export declare class AppError extends Error {
    code: string;
    message: string;
    statusCode: number;
    details?: Record<string, any> | undefined;
    constructor(code: string, message: string, statusCode?: number, details?: Record<string, any> | undefined);
}
/**
 * Format error response
 */
export declare function formatErrorResponse(error: Error | AppError): ErrorResponse;
/**
 * Handle errors in tool/resource execution
 */
export declare function handleToolError(ctx: ExecutionContext, error: Error | AppError): void;
//# sourceMappingURL=errorHandler.d.ts.map