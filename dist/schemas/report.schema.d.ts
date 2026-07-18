import { z } from '@nitrostack/core';
export declare const ReportGenerationInputSchema: z.ZodObject<{
    disease: z.ZodString;
    confidence: z.ZodNumber;
    weatherSummary: z.ZodString;
    soilSummary: z.ZodString;
    fertilizerRecommendation: z.ZodArray<z.ZodString, "many">;
    irrigationAdvice: z.ZodString;
    finalRecommendation: z.ZodString;
}, "strip", z.ZodTypeAny, {
    disease: string;
    confidence: number;
    fertilizerRecommendation: string[];
    weatherSummary: string;
    soilSummary: string;
    irrigationAdvice: string;
    finalRecommendation: string;
}, {
    disease: string;
    confidence: number;
    fertilizerRecommendation: string[];
    weatherSummary: string;
    soilSummary: string;
    irrigationAdvice: string;
    finalRecommendation: string;
}>;
export declare const ReportGenerationOutputSchema: z.ZodObject<{
    reportName: z.ZodString;
    downloadUrl: z.ZodString;
}, "strip", z.ZodTypeAny, {
    reportName: string;
    downloadUrl: string;
}, {
    reportName: string;
    downloadUrl: string;
}>;
export type ReportGenerationInput = z.infer<typeof ReportGenerationInputSchema>;
export type ReportGenerationOutput = z.infer<typeof ReportGenerationOutputSchema>;
//# sourceMappingURL=report.schema.d.ts.map