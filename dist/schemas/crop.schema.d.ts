import { z } from '@nitrostack/core';
export declare const CropRecommendationInputSchema: z.ZodObject<{
    disease: z.ZodString;
    weather: z.ZodString;
    soilHealth: z.ZodString;
}, "strip", z.ZodTypeAny, {
    disease: string;
    soilHealth: string;
    weather: string;
}, {
    disease: string;
    soilHealth: string;
    weather: string;
}>;
export declare const CropRecommendationOutputSchema: z.ZodObject<{
    recommendations: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    recommendations: string[];
}, {
    recommendations: string[];
}>;
export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;
//# sourceMappingURL=crop.schema.d.ts.map