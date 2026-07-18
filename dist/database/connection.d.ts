/**
 * Database Connection Layer
 *
 * Manages SQLite database connection and initialization for FarmAssist AI.
 * Provides connection pooling and lifecycle management.
 */
export interface DatabaseConnectionOptions {
    path: string;
    readonly?: boolean;
    timeout?: number;
}
export interface DatabaseConnection {
    isConnected: boolean;
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    query(sql: string, params?: any[]): Promise<any[]>;
    run(sql: string, params?: any[]): Promise<{
        lastID: number;
        changes: number;
    }>;
    transaction<T>(callback: () => Promise<T>): Promise<T>;
}
/**
 * SQLite Database Connection Service
 *
 * Handles database lifecycle and provides query execution methods.
 * Implements connection pooling and error handling.
 */
export declare class DatabaseConnectionService implements DatabaseConnection {
    private db;
    isConnected: boolean;
    constructor();
    /**
     * Initialize database connection
     */
    connect(): Promise<void>;
    /**
     * Close database connection
     */
    disconnect(): Promise<void>;
    /**
     * Execute SELECT query
     */
    query(sql: string, params?: any[]): Promise<any[]>;
    /**
     * Execute INSERT/UPDATE/DELETE query
     */
    run(sql: string, params?: any[]): Promise<{
        lastID: number;
        changes: number;
    }>;
    /**
     * Execute queries within a transaction
     */
    transaction<T>(callback: () => Promise<T>): Promise<T>;
}
//# sourceMappingURL=connection.d.ts.map