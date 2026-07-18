/**
 * Error Handler Middleware
 * 
 * Centralized error handling for the FarmAssist AI application.
 * Catches and formats errors for consistent API responses.
 */

import { ExecutionContext } from '@nitrostack/core';
import { ERROR_MESSAGES, HTTP_STATUS } from '../config/constants.js';

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  timestamp: string;
}

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * Format error response
 */
export function formatErrorResponse(error: Error | AppError): ErrorResponse {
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
export function handleToolError(ctx: ExecutionContext, error: Error | AppError): void {
  if (error instanceof AppError) {
    ctx.logger.error(`[${error.code}] ${error.message}`, error.details);
  } else {
    ctx.logger.error('Unexpected error', { message: error.message, stack: error.stack });
  }
}
