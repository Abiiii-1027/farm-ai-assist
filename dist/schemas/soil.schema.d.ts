import { z } from '@nitrostack/core';
export declare const SoilAnalysisInputSchema: z.ZodObject<{
    ph: z.ZodNumber;
    nitrogen: z.ZodNumber;
    phosphorus: z.ZodNumber;
    potassium: z.ZodNumber;
    moisture: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    ph: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    moisture: number;
}, {
    ph: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    moisture: number;
}>;
export declare const SoilAnalysisOutputSchema: z.ZodObject<{
    soilHealth: z.ZodString;
    nutrientDeficiencies: z.ZodArray<z.ZodString, "many">;
    fertilizerRecommendation: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    soilHealth: string;
    nutrientDeficiencies: string[];
    fertilizerRecommendation: string[];
}, {
    soilHealth: string;
    nutrientDeficiencies: string[];
    fertilizerRecommendation: string[];
}>;
export type SoilAnalysisInput = z.infer<typeof SoilAnalysisInputSchema>;
export type SoilAnalysisOutput = z.infer<typeof SoilAnalysisOutputSchema>;
//# sourceMappingURL=soil.schema.d.ts.map