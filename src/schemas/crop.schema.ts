import { z } from '@nitrostack/core';

export const CropRecommendationInputSchema = z.object({
  disease: z.string(),
  weather: z.string(),
  soilHealth: z.string()
});

export const CropRecommendationOutputSchema = z.object({
  recommendations: z.array(z.string())
});

export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;
