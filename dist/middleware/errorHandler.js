/**
 * Error Handler Middleware
 *
 * Centralized error handling for the FarmAssist AI application.
 * Catches and formats errors for consistent API responses.
 */
import { ERROR_MESSAGES, HTTP_STATUS } from '../config/constants.js';
export class AppError extends Error {
    code;
    message;
    statusCode;
    details;
    constructor(code, message, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, details) {
        super(message);
        this.code = code;
        this.message = message;
        this.statusCode = statusCode;
        this.details = details;
        this.name = 'AppError';
    }
}
/**
 * Format error response
 */
export function formatErrorResponse(error) {
    const timestamp = new Date().toISOString();
    if (error instanceof AppError) {
        return {
            success: false,
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
            },
            timestamp,
        };
    }
    return {
        success: false,
        error: {
            code: 'INTERNAL_ERROR',
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
        },
        timestamp,
    };
}
/**
 * Handle errors in tool/resource execution
 */
export function handleToolError(ctx, error) {
    if (error instanceof AppError) {
        ctx.logger.error(`[${error.code}] ${error.message}`, error.details);
    }
    else {
        ctx.logger.error('Unexpected error', { message: error.message, stack: error.stack });
    }
}
//# sourceMappingURL=errorHandler.js.map