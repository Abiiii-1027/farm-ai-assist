import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { FarmModule } from './modules/farm/farm.module.js';
import { SystemHealthCheck } from './health/system.health.js';

/**
 * Root Application Module
 * 
 * This is the main module that bootstraps the MCP server.
 * It registers all feature modules and health checks.
 */
@McpApp({
  module: AppModule,
  server: {
    name: 'farm-assist-ai',
    version: '0.1.0'
  },
  logging: {
    level: 'info'
  }
})
@Module({
  name: 'app',
  description: 'Root application module for FarmAssist AI',
  imports: [
    ConfigModule.forRoot(),
    FarmModule
  ],
  providers: [
    // Health Checks
    SystemHealthCheck,
  ]
})
export class AppModule {}

