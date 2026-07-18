/**
 * FarmAssist Frontend Types
 */

export interface FormState {
  crop: string;
  image: File | null;
  symptoms: string;
  latitude: number | null;
  longitude: number | null;
  location: string;
  ph: number | null;
  nitrogen: number | null;
  phosphorus: number | null;
  potassium: number | null;
  moisture: number | null;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  location: string;
  error?: string;
}

export interface AnalysisResult {
  disease: {
    name: string;
    confidence: number;
  };
  weather: {
    condition: string;
    temperature: number;
    humidity: number;
  };
  fertilizer: {
    recommendation: string;
  };
  irrigation: {
    recommendation: string;
  };
  recommendation: string;
}

export interface GeolocationState {
  loading: boolean;
  error: string | null;
  latitude: number | null;
  longitude: number | null;
  location: string | null;
}
