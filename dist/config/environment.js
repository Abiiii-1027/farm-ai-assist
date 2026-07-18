/**
 * Load and validate environment configuration
 */
export function loadEnvironmentConfig(configService) {
    return {
        nodeEnv: process.env.NODE_ENV || 'development',
        port: parseInt(process.env.PORT || '3000', 10),
        host: process.env.HOST || 'localhost',
        databaseUrl: process.env.DATABASE_URL || 'sqlite:./farm-assist.db',
        databasePath: process.env.DATABASE_PATH || './farm-assist.db',
        logLevel: process.env.LOG_LEVEL || 'info',
        weatherApiUrl: process.env.WEATHER_API_URL || 'https://api.openweathermap.org',
        weatherApiKey: process.env.WEATHER_API_KEY || '',
        appName: 'FarmAssist AI',
        appVersion: '0.1.0',
    };
}
//# sourceMappingURL=environment.js.map