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
export function logToolExecution(
  ctx: ExecutionContext,
  toolName: string,
  startTime: number,
  params?: Record<string, any>
): void {
  const duration = Date.now() - startTime;
  ctx.logger.info(`Tool executed: ${toolName}`, {
    duration: `${duration}ms`,
    params: params ? Object.keys(params) : [],
  });
}

/**
 * Log resource access
 */
export function logResourceAccess(
  ctx: ExecutionContext,
  resourceName: string,
  startTime: number
): void {
  const duration = Date.now() - startTime;
  ctx.logger.info(`Resource accessed: ${resourceName}`, {
    duration: `${duration}ms`,
  });
}

/**
 * Log database operation
 */
export function logDatabaseOperation(
  ctx: ExecutionContext,
  operation: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE',
  table: string,
  duration: number
): void {
  ctx.logger.debug(`Database ${operation} on ${table}`, {
    duration: `${duration}ms`,
  });
}
