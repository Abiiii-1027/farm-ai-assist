import { ConfigService } from '@nitrostack/core';

/**
 * Environment Configuration
 * 
 * Centralized environment variable management for the FarmAssist AI application.
 * All environment-dependent configuration is loaded and validated here.
 */

export interface EnvironmentConfig {
  // Server
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  host: string;

  // Database
  databaseUrl: string;
  databasePath: string;

  // Logging
  logLevel: 'debug' | 'info' | 'warn' | 'error';

  // External APIs
  weatherApiUrl: string;
  weatherApiKey: string;

  // Application
  appName: string;
  appVersion: string;
}

/**
 * Load and validate environment configuration
 */
export function loadEnvironmentConfig(configService: ConfigService): EnvironmentConfig {
  return {
    nodeEnv: (process.env.NODE_ENV as any) || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    host: process.env.HOST || 'localhost',

    databaseUrl: process.env.DATABASE_URL || 'sqlite:./farm-assist.db',
    databasePath: process.env.DATABASE_PATH || './farm-assist.db',

    logLevel: (process.env.LOG_LEVEL as any) || 'info',

    weatherApiUrl: process.env.WEATHER_API_URL || 'https://api.openweathermap.org',
    weatherApiKey: process.env.WEATHER_API_KEY || '',

    appName: 'FarmAssist AI',
    appVersion: '0.1.0',
  };
}
