/**
 * Mock Disease Database
 *
 * Static disease data keyed by crop and symptom patterns.
 * Used for testing and demonstration purposes.
 */
import { DiagnoseCropDiseaseOutput } from '../schemas/disease.schema.js';
/**
 * Find disease diagnosis from mock database
 *
 * @param crop - Crop name (case-insensitive)
 * @param symptoms - Symptom description (case-insensitive)
 * @returns Disease diagnosis or null if not found
 */
export declare function findMockDisease(crop: string, symptoms: string): DiagnoseCropDiseaseOutput | null;
/**
 * Get all supported crops
 */
export declare function getSupportedCrops(): string[];
/**
 * Get all diseases for a specific crop
 */
export declare function getDiseasesForCrop(crop: string): string[];
//# sourceMappingURL=mockDiseases.d.ts.map