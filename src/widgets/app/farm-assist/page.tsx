'use client';

import React, { useState, useRef } from 'react';
import { MapPin, Mic, Upload } from 'lucide-react';

export const dynamic = 'force-dynamic';

// Mock reverse geocoding
function mockReverseGeocode(lat: number, lng: number): string {
  if (lat > 28 && lat < 35 && lng > 68 && lng < 97) {
    return 'Haryana, India';
  }
  if (lat > 19 && lat < 28 && lng > 72 && lng < 88) {
    return 'Maharashtra, India';
  }
  if (lat > 9 && lat < 19 && lng > 76 && lng < 84) {
    return 'Karnataka, India';
  }
  return `${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E`;
}

// Main Page
const CROP_OPTIONS = [
  { value: 'rice', label: 'Rice' },
  { value: 'wheat', label: 'Wheat' },
  { value: 'corn', label: 'Corn' },
  { value: 'cotton', label: 'Cotton' },
  { value: 'sugarcane', label: 'Sugarcane' },
  { value: 'potato', label: 'Potato' },
  { value: 'tomato', label: 'Tomato' },
  { value: 'onion', label: 'Onion' },
];

export default function FarmAssistPage() {
  const [formState, setFormState] = useState({
    crop: '',
    image: null as any,
    symptoms: '',
    latitude: null as number | null,
    longitude: null as number | null,
    location: '',
    ph: null as number | null,
    nitrogen: null as number | null,
    phosphorus: null as number | null,
    potassium: null as number | null,
    moisture: null as number | null,
  });

  const [showResults, setShowResults] = useState(false);
  const [useManualLocation, setUseManualLocation] = useState(false);
  const [manualLocation, setManualLocation] = useState('');

  const [geoState, setGeoState] = useState({
    loading: false,
    error: null as string | null,
    latitude: null as number | null,
    longitude: null as number | null,
    location: null as string | null,
  });

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<any>(null);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setGeoState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
      }));
      return;
    }

    setGeoState((prev) => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const location = mockReverseGeocode(latitude, longitude);

        setGeoState({
          loading: false,
          error: null,
          latitude,
          longitude,
          location,
        });
      },
      (error: any) => {
        let errorMessage = 'Unable to retrieve location';

        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Location permission denied. Please search manually.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = 'Location information is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          errorMessage = 'Location request timed out.';
        }

        setGeoState({
          loading: false,
          error: errorMessage,
          latitude: null,
          longitude: null,
          location: null,
        });
      }
    );
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: any) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        setFormState((prev) => ({ ...prev, image: file }));
      }
    }
  };

  const handleFileInputChange = (e: any) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      setFormState((prev) => ({ ...prev, image: files[0] }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-green-600 text-white py-8 px-4 mb-8 rounded-lg">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-4xl">🌾</span>
            <h1 className="text-3xl md:text-4xl font-bold">FarmAssist AI</h1>
          </div>
          <p className="text-center text-lg text-green-100">
            AI Farming Assistant
          </p>
        </div>

        {/* Crop Selection Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Select Your Crop
          </h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Crop Type
            </label>
            <select
              value={formState.crop}
              onChange={(e) => setFormState((prev) => ({ ...prev, crop: e.target.value }))}
              className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select an option</option>
              {CROP_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Image Upload Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Upload Crop Image
          </h2>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragging
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 bg-gray-50 hover:border-green-400'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
              aria-label="Upload crop image"
            />

            <Upload className="mx-auto mb-3 text-green-600" size={40} />

            <p className="text-lg font-semibold text-gray-800 mb-2">
              Drag & Drop your image here
            </p>
            <p className="text-gray-600 mb-4">or</p>
            <p className="text-green-600 font-semibold">Choose Image</p>

            {formState.image && (
              <p className="text-sm text-gray-600 mt-4">
                Selected: <span className="font-semibold">{formState.image.name}</span>
              </p>
            )}
          </div>
        </div>

        {/* Symptoms Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Describe Symptoms
          </h2>
          <div className="relative">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Symptoms
              </label>
              <textarea
                value={formState.symptoms}
                onChange={(e) => setFormState((prev) => ({ ...prev, symptoms: e.target.value }))}
                placeholder="Describe any visible symptoms or issues with your crop..."
                rows={6}
                className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>
            <button
              className="absolute bottom-6 right-6 text-gray-400 hover:text-green-600 transition-colors"
              aria-label="Voice input (not implemented)"
              title="Voice input not available"
            >
              <Mic size={24} />
            </button>
          </div>
        </div>

        {/* Location Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin size={24} className="text-green-600" />
            Location
          </h2>

          {!useManualLocation ? (
            <>
              <button
                onClick={() => {
                  setUseManualLocation(false);
                  requestLocation();
                }}
                disabled={geoState.loading}
                className="w-full px-8 py-4 text-lg font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 mb-4 bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
              >
                {geoState.loading ? 'Requesting Location...' : 'Use My Current Location'}
              </button>

              {geoState.error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <p className="text-red-700 text-sm">{geoState.error}</p>
                  <button
                    onClick={() => setUseManualLocation(true)}
                    className="text-red-600 underline text-sm mt-2 hover:text-red-700"
                  >
                    Search Location Manually
                  </button>
                </div>
              )}

              {geoState.latitude && geoState.longitude && (
                <div className="space-y-3">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={geoState.location || ''}
                      readOnly
                      className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300 bg-gray-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Latitude
                      </label>
                      <input
                        type="text"
                        value={geoState.latitude.toFixed(6)}
                        readOnly
                        className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300 bg-gray-100"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Longitude
                      </label>
                      <input
                        type="text"
                        value={geoState.longitude.toFixed(6)}
                        readOnly
                        className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300 bg-gray-100"
                      />
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Location
                </label>
                <input
                  type="text"
                  value={manualLocation}
                  onChange={(e) => setManualLocation(e.target.value)}
                  placeholder="Enter city, district, or state..."
                  className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    if (manualLocation.trim()) {
                      setGeoState({
                        loading: false,
                        error: null,
                        latitude: 0,
                        longitude: 0,
                        location: manualLocation,
                      });
                      setUseManualLocation(false);
                    }
                  }}
                  className="flex-1 px-6 py-3 text-base font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-green-600 text-white hover:bg-green-700 focus:ring-green-500"
                >
                  Search
                </button>
                <button
                  onClick={() => setUseManualLocation(false)}
                  className="flex-1 px-6 py-3 text-base font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Soil Values Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Soil Values (Optional)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                pH
              </label>
              <input
                type="number"
                value={formState.ph ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : parseFloat(e.target.value);
                  setFormState((prev) => ({ ...prev, ph: val }));
                }}
                placeholder="e.g., 6.5"
                className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nitrogen (N) ppm
              </label>
              <input
                type="number"
                value={formState.nitrogen ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : parseFloat(e.target.value);
                  setFormState((prev) => ({ ...prev, nitrogen: val }));
                }}
                placeholder="e.g., 50"
                className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phosphorus (P) ppm
              </label>
              <input
                type="number"
                value={formState.phosphorus ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : parseFloat(e.target.value);
                  setFormState((prev) => ({ ...prev, phosphorus: val }));
                }}
                placeholder="e.g., 25"
                className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Potassium (K) ppm
              </label>
              <input
                type="number"
                value={formState.potassium ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : parseFloat(e.target.value);
                  setFormState((prev) => ({ ...prev, potassium: val }));
                }}
                placeholder="e.g., 150"
                className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Moisture (%)
              </label>
              <input
                type="number"
                value={formState.moisture ?? ''}
                onChange={(e) => {
                  const val = e.target.value === '' ? null : parseFloat(e.target.value);
                  setFormState((prev) => ({ ...prev, moisture: val }));
                }}
                placeholder="e.g., 25"
                className="w-full px-4 py-3 text-base border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent border-gray-300"
              />
            </div>
          </div>
        </div>

        {/* Analyze Button */}
        <button
          onClick={() => {
            if (!formState.crop) {
              alert('Please select a crop');
              return;
            }

            if (!geoState.latitude || !geoState.longitude) {
              alert('Please provide location information');
              return;
            }

            setFormState((prev) => ({
              ...prev,
              latitude: geoState.latitude,
              longitude: geoState.longitude,
              location: geoState.location || '',
            }));

            setShowResults(true);
          }}
          className="w-full px-8 py-4 text-lg font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 mb-8 text-xl bg-green-600 text-white hover:bg-green-700 focus:ring-green-500"
        >
          Analyze Crop
        </button>

        {/* Results Section */}
        {showResults && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Analysis Results
            </h2>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Disease Detection
              </h3>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-semibold">Disease:</span> Leaf Spot
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Confidence:</span> 87%
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Weather Information
              </h3>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-semibold">Condition:</span> Partly Cloudy
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Temperature:</span> 28°C
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Humidity:</span> 65%
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Fertilizer Recommendation
              </h3>
              <p className="text-gray-700">
                Apply NPK 20:20:20 at 50 kg/hectare. Increase nitrogen for better leaf development.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Irrigation Recommendation
              </h3>
              <p className="text-gray-700">
                Water every 3-4 days. Ensure soil moisture is between 20-30%. Avoid waterlogging.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                General Recommendation
              </h3>
              <p className="text-gray-700">
                Monitor the crop closely for disease progression. Apply fungicide if symptoms worsen. Maintain proper spacing between plants for better air circulation.
              </p>
            </div>

            <button
              disabled
              className="w-full px-8 py-4 text-lg font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 bg-gray-300 text-gray-500 cursor-not-allowed"
            >
              Download Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
