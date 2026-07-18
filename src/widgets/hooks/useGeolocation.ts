'use client';

import { useState, useCallback } from 'react';
import { GeolocationState } from '../types/index.js';

/**
 * Mock reverse geocoding function
 * In production, this would call OpenStreetMap Nominatim or similar API
 */
function mockReverseGeocode(lat: number, lng: number): string {
  // Simple mock based on latitude/longitude ranges
  // In production, replace with real reverse geocoding API call
  if (lat > 28 && lat < 35 && lng > 68 && lng < 97) {
    return 'Haryana, India'; // Northern India
  }
  if (lat > 19 && lat < 28 && lng > 72 && lng < 88) {
    return 'Maharashtra, India'; // Western India
  }
  if (lat > 9 && lat < 19 && lng > 76 && lng < 84) {
    return 'Karnataka, India'; // Southern India
  }
  return `${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E`;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    loading: false,
    error: null,
    latitude: null,
    longitude: null,
    location: null,
  });

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const location = mockReverseGeocode(latitude, longitude);

        setState({
          loading: false,
          error: null,
          latitude,
          longitude,
          location,
        });
      },
      (error) => {
        let errorMessage = 'Unable to retrieve location';

        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Location permission denied. Please search manually.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = 'Location information is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          errorMessage = 'Location request timed out.';
        }

        setState({
          loading: false,
          error: errorMessage,
          latitude: null,
          longitude: null,
          location: null,
        });
      }
    );
  }, []);

  const setManualLocation = useCallback((location: string, lat: number, lng: number) => {
    setState({
      loading: false,
      error: null,
      latitude: lat,
      longitude: lng,
      location,
    });
  }, []);

  return {
    ...state,
    requestLocation,
    setManualLocation,
  };
}
