/**
 * FarmAssist Module
 * 
 * Core module for farm management functionality.
 * Registers all farm-related tools, resources, and services.
 */

import { Module } from '@nitrostack/core';
import { DiseaseDiagnosisTools } from './disease-diagnosis.tools.js';

@Module({
  name: 'farm',
  description: 'FarmAssist - AI-powered farming assistant module',
  imports: [],
  controllers: [DiseaseDiagnosisTools],
  providers: [],
})
export class FarmModule {}
