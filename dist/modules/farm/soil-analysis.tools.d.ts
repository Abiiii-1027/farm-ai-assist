import { ExecutionContext } from '@nitrostack/core';
export declare class SoilAnalysisTools {
    soilAnalysis(input: any, ctx: ExecutionContext): Promise<{
        soilHealth: string;
        nutrientDeficiencies: string[];
        fertilizerRecommendation: string[];
    }>;
}
//# sourceMappingURL=soil-analysis.tools.d.ts.map