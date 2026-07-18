import { z } from '@nitrostack/core';
export declare const WeatherAnalysisInputSchema: z.ZodObject<{
    location: z.ZodString;
    date: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    location: string;
    date?: string | undefined;
}, {
    location: string;
    date?: string | undefined;
}>;
export declare const WeatherAnalysisOutputSchema: z.ZodObject<{
    temperature: z.ZodString;
    humidity: z.ZodString;
    rainfall: z.ZodString;
    weatherImpact: z.ZodString;
}, "strip", z.ZodTypeAny, {
    temperature: string;
    humidity: string;
    rainfall: string;
    weatherImpact: string;
}, {
    temperature: string;
    humidity: string;
    rainfall: string;
    weatherImpact: string;
}>;
export type WeatherAnalysisInput = z.infer<typeof WeatherAnalysisInputSchema>;
export type WeatherAnalysisOutput = z.infer<typeof WeatherAnalysisOutputSchema>;
//# sourceMappingURL=weather.schema.d.ts.map