import { z } from '@nitrostack/core';

export const ReportGenerationInputSchema = z.object({
  disease: z.string(),
  confidence: z.number(),
  weatherSummary: z.string(),
  soilSummary: z.string(),
  fertilizerRecommendation: z.array(z.string()),
  irrigationAdvice: z.string(),
  finalRecommendation: z.string()
});

export const ReportGenerationOutputSchema = z.object({
  reportName: z.string(),
  downloadUrl: z.string()
});

export type ReportGenerationInput = z.infer<typeof ReportGenerationInputSchema>;
export type ReportGenerationOutput = z.infer<typeof ReportGenerationOutputSchema>;
