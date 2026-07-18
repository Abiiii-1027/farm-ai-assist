/**
 * Disease Diagnosis Schema
 *
 * Zod schemas for crop disease diagnosis input and output validation.
 */
import { z } from '@nitrostack/core';
/**
 * Input schema for disease diagnosis
 */
export declare const DiagnoseCropDiseaseInputSchema: z.ZodObject<{
    crop: z.ZodString;
    symptoms: z.ZodString;
    image: z.ZodOptional<z.ZodObject<{
        file_name: z.ZodString;
        file_type: z.ZodString;
        file_content: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        file_name: string;
        file_type: string;
        file_content?: string | undefined;
    }, {
        file_name: string;
        file_type: string;
        file_content?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    crop: string;
    symptoms: string;
    image?: {
        file_name: string;
        file_type: string;
        file_content?: string | undefined;
    } | undefined;
}, {
    crop: string;
    symptoms: string;
    image?: {
        file_name: string;
        file_type: string;
        file_content?: string | undefined;
    } | undefined;
}>;
/**
 * Output schema for disease diagnosis
 */
export declare const DiagnoseCropDiseaseOutputSchema: z.ZodObject<{
    disease: z.ZodString;
    confidence: z.ZodNumber;
    possibleCauses: z.ZodArray<z.ZodString, "many">;
    recommendedTreatment: z.ZodArray<z.ZodString, "many">;
    prevention: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    disease: string;
    confidence: number;
    possibleCauses: string[];
    recommendedTreatment: string[];
    prevention: string[];
}, {
    disease: string;
    confidence: number;
    possibleCauses: string[];
    recommendedTreatment: string[];
    prevention: string[];
}>;
/**
 * Error response schema
 */
export declare const DiagnoseCropDiseaseErrorSchema: z.ZodObject<{
    error: z.ZodString;
    code: z.ZodString;
    details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    code: string;
    error: string;
    details?: Record<string, any> | undefined;
}, {
    code: string;
    error: string;
    details?: Record<string, any> | undefined;
}>;
/**
 * TypeScript types derived from schemas
 */
export type DiagnoseCropDiseaseInput = z.infer<typeof DiagnoseCropDiseaseInputSchema>;
export type DiagnoseCropDiseaseOutput = z.infer<typeof DiagnoseCropDiseaseOutputSchema>;
export type DiagnoseCropDiseaseError = z.infer<typeof DiagnoseCropDiseaseErrorSchema>;
//# sourceMappingURL=disease.schema.d.ts.map