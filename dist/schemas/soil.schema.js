import { z } from '@nitrostack/core';
export const SoilAnalysisInputSchema = z.object({
    ph: z.number(),
    nitrogen: z.number(),
    phosphorus: z.number(),
    potassium: z.number(),
    moisture: z.number()
});
export const SoilAnalysisOutputSchema = z.object({
    soilHealth: z.string(),
    nutrientDeficiencies: z.array(z.string()),
    fertilizerRecommendation: z.array(z.string())
});
//# sourceMappingURL=soil.schema.js.map