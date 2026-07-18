/**
 * Domain Type Definitions
 *
 * Types for core business domain entities.
 */
/**
 * Farm entity
 */
export interface Farm {
    id: string;
    name: string;
    location: {
        latitude: number;
        longitude: number;
        address?: string;
    };
    size: number;
    createdAt: string;
    updatedAt: string;
}
/**
 * Crop entity
 */
export interface Crop {
    id: string;
    farmId: string;
    type: string;
    plantingDate: string;
    expectedHarvestDate?: string;
    area: number;
    status: 'planning' | 'planted' | 'growing' | 'harvested';
    createdAt: string;
    updatedAt: string;
}
/**
 * Soil data entity
 */
export interface SoilData {
    id: string;
    farmId: string;
    cropId?: string;
    condition: 'poor' | 'fair' | 'good' | 'excellent';
    ph: number;
    moisture: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    recordedAt: string;
    createdAt: string;
}
/**
 * Weather observation entity
 */
export interface WeatherObservation {
    id: string;
    farmId: string;
    temperature: number;
    humidity: number;
    precipitation: number;
    windSpeed: number;
    condition: string;
    recordedAt: string;
    createdAt: string;
}
/**
 * Farm observation entity
 */
export interface FarmObservation {
    id: string;
    farmId: string;
    cropId?: string;
    type: string;
    description: string;
    severity?: 'low' | 'medium' | 'high';
    recordedAt: string;
    createdAt: string;
}
//# sourceMappingURL=domain.d.ts.map