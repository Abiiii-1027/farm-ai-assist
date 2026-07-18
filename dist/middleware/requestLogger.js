/**
 * Request Logger Middleware
 *
 * Logs incoming requests and outgoing responses for debugging and monitoring.
 * Tracks request duration and status codes.
 */
/**
 * Log tool/resource execution
 */
export function logToolExecution(ctx, toolName, startTime, params) {
    const duration = Date.now() - startTime;
    ctx.logger.info(`Tool executed: ${toolName}`, {
        duration: `${duration}ms`,
        params: params ? Object.keys(params) : [],
    });
}
/**
 * Log resource access
 */
export function logResourceAccess(ctx, resourceName, startTime) {
    const duration = Date.now() - startTime;
    ctx.logger.info(`Resource accessed: ${resourceName}`, {
        duration: `${duration}ms`,
    });
}
/**
 * Log database operation
 */
export function logDatabaseOperation(ctx, operation, table, duration) {
    ctx.logger.debug(`Database ${operation} on ${table}`, {
        duration: `${duration}ms`,
    });
}
//# sourceMappingURL=requestLogger.js.map