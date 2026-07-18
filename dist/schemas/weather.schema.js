import { z } from '@nitrostack/core';
export const WeatherAnalysisInputSchema = z.object({
    location: z.string(),
    date: z.string().optional()
});
export const WeatherAnalysisOutputSchema = z.object({
    temperature: z.string(),
    humidity: z.string(),
    rainfall: z.string(),
    weatherImpact: z.string()
});
//# sourceMappingURL=weather.schema.js.map