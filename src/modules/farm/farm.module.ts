import { Module } from '@nitrostack/core';

import { DiseaseDiagnosisTools } from './disease-diagnosis.tools.js';
import { WeatherAnalysisTools } from './weather-analysis.tools.js';
import { SoilAnalysisTools } from './soil-analysis.tools.js';
import { CropRecommendationTools } from './crop-recommendation.tools.js';
import { ReportGenerationTools } from './report-generation.tools.js';

@Module({
  name: 'farm',
  description: 'FarmAssist AI - AI-powered crop diagnosis assistant',
  imports: [],
  controllers: [
    DiseaseDiagnosisTools,
    WeatherAnalysisTools,
    SoilAnalysisTools,
    CropRecommendationTools,
    ReportGenerationTools
  ],
  providers: [],
})
export class FarmModule {}