import { ConfigService } from '@nitrostack/core';
/**
 * Environment Configuration
 *
 * Centralized environment variable management for the FarmAssist AI application.
 * All environment-dependent configuration is loaded and validated here.
 */
export interface EnvironmentConfig {
    nodeEnv: 'development' | 'production' | 'test';
    port: number;
    host: string;
    databaseUrl: string;
    databasePath: string;
    logLevel: 'debug' | 'info' | 'warn' | 'error';
    weatherApiUrl: string;
    weatherApiKey: string;
    appName: string;
    appVersion: string;
}
/**
 * Load and validate environment configuration
 */
export declare function loadEnvironmentConfig(configService: ConfigService): EnvironmentConfig;
//# sourceMappingURL=environment.d.ts.map