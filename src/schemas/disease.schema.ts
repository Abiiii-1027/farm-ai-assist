/**
 * Disease Diagnosis Schema
 * 
 * Zod schemas for crop disease diagnosis input and output validation.
 */

import { z } from '@nitrostack/core';

/**
 * Input schema for disease diagnosis
 */
export const DiagnoseCropDiseaseInputSchema = z.object({
  crop: z.string()
    .min(1, 'Crop name is required')
    .describe('Name of the crop (e.g., Rice, Wheat, Corn)'),
  
  symptoms: z.string()
    .min(1, 'Symptoms description is required')
    .describe('Description of observed symptoms on the crop'),
  
  image: z.object({
    file_name: z.string().describe('Name of the uploaded image file'),
    file_type: z.string().describe('MIME type of the image'),
    file_content: z.string().optional().describe('Base64 encoded image content (optional)')
  }).optional().describe('Optional uploaded crop image metadata')
});

/**
 * Output schema for disease diagnosis
 */
export const DiagnoseCropDiseaseOutputSchema = z.object({
  disease: z.string()
    .describe('Identified disease name'),
  
  confidence: z.number()
    .min(0)
    .max(1)
    .describe('Confidence score (0-1) of the diagnosis'),
  
  possibleCauses: z.array(z.string())
    .describe('List of possible causes for the disease'),
  
  recommendedTreatment: z.array(z.string())
    .describe('List of recommended treatment options'),
  
  prevention: z.array(z.string())
    .describe('List of prevention strategies for future occurrences')
});

/**
 * Error response schema
 */
export const DiagnoseCropDiseaseErrorSchema = z.object({
  error: z.string().describe('Error message'),
  code: z.string().describe('Error code'),
  details: z.record(z.any()).optional().describe('Additional error details')
});

/**
 * TypeScript types derived from schemas
 */
export type DiagnoseCropDiseaseInput = z.infer<typeof DiagnoseCropDiseaseInputSchema>;
export type DiagnoseCropDiseaseOutput = z.infer<typeof DiagnoseCropDiseaseOutputSchema>;
export type DiagnoseCropDiseaseError = z.infer<typeof DiagnoseCropDiseaseErrorSchema>;
