var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nitrostack/core';
import { DiseaseDiagnosisTools } from './disease-diagnosis.tools.js';
import { WeatherAnalysisTools } from './weather-analysis.tools.js';
import { SoilAnalysisTools } from './soil-analysis.tools.js';
import { CropRecommendationTools } from './crop-recommendation.tools.js';
import { ReportGenerationTools } from './report-generation.tools.js';
let FarmModule = class FarmModule {
};
FarmModule = __decorate([
    Module({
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
], FarmModule);
export { FarmModule };
//# sourceMappingURL=farm.module.js.map