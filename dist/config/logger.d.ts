/**
 * Logger Configuration
 *
 * Centralized logging setup for the FarmAssist AI application.
 * Uses the NitroStack ExecutionContext logger for MCP-safe logging.
 */
export declare enum LogLevel {
    DEBUG = "debug",
    INFO = "info",
    WARN = "warn",
    ERROR = "error"
}
export interface LogEntry {
    timestamp: string;
    level: LogLevel;
    message: string;
    context?: string;
    data?: Record<string, any>;
}
/**
 * Logger interface for consistent logging across the application.
 * Use ctx.logger from ExecutionContext in tools/resources/prompts.
 * For services without context, inject the framework logger.
 */
export interface ILogger {
    debug(message: string, data?: Record<string, any>): void;
    info(message: string, data?: Record<string, any>): void;
    warn(message: string, data?: Record<string, any>): void;
    error(message: string, error?: Error | Record<string, any>): void;
}
//# sourceMappingURL=logger.d.ts.map