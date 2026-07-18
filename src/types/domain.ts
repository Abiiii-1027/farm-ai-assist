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
  size: number; // in hectares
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
  area: number; // in hectares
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
  moisture: number; // percentage
  nitrogen: number; // ppm
  phosphorus: number; // ppm
  potassium: number; // ppm
  recordedAt: string;
  createdAt: string;
}

/**
 * Weather observation entity
 */
export interface WeatherObservation {
  id: string;
  farmId: string;
  temperature: number; // Celsius
  humidity: number; // percentage
  precipitation: number; // mm
  windSpeed: number; // km/h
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
