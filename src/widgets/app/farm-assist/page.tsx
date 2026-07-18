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
        <div className="rounded-3xl bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500 text-white p-10 shadow-xl mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-4xl">🌾</span>
            <h1 className="text-5xl font-extrabold tracking-tight">FarmAssist AI</h1>
          </div>
          <p className="mt-3 text-center text-green-100 text-lg max-w-xl mx-auto">
            Diagnose crop diseases using AI, weather insights and soil analysis.
          </p>
        </div>

{/* Crop Selection Card */}
<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 p-8 mb-6 hover:shadow-2xl transition-all duration-300">

  <div className="flex items-center gap-3 mb-6">
    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
      🌾
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Crop Information
      </h2>

      <p className="text-gray-500 text-sm">
        Choose the crop you want to diagnose.
      </p>
    </div>
  </div>

  <label className="block text-sm font-semibold text-gray-700 mb-2">
    Crop Type
  </label>

  <select
    value={formState.crop}
    onChange={(e) =>
      setFormState((prev) => ({
        ...prev,
        crop: e.target.value,
      }))
    }
    className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg text-gray-800 outline-none transition-all duration-300 focus:border-green-500 focus:ring-4 focus:ring-green-100"
  >
    <option value="">🌱 Select your crop</option>

    {CROP_OPTIONS.map((option) => (
      <option
        key={option.value}
        value={option.value}
      >
        {option.label}
      </option>
    ))}
  </select>

</div>

{/* Image Upload Card */}
<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 p-8 mb-6 hover:shadow-2xl transition-all duration-300">

  <div className="flex items-center gap-3 mb-6">
    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
      📷
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Upload Crop Image
      </h2>

      <p className="text-gray-500 text-sm">
        Upload a clear photo of the affected crop for AI analysis.
      </p>
    </div>
  </div>

  <div
    onDragOver={handleDragOver}
    onDragLeave={handleDragLeave}
    onDrop={handleDrop}
    onClick={() => fileInputRef.current?.click()}
    className={`rounded-3xl border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-300 ${
      isDragging
        ? "border-green-500 bg-green-50 scale-[1.02]"
        : "border-green-200 bg-gradient-to-br from-green-50 via-white to-green-50 hover:border-green-500 hover:shadow-lg"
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

    <Upload
      className="mx-auto mb-5 text-green-600"
      size={60}
    />

    <h3 className="text-2xl font-bold text-gray-800">
      Drag & Drop Crop Image
    </h3>

    <p className="mt-3 text-gray-500">
      or click anywhere to browse your files
    </p>

    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3 text-white font-semibold shadow-lg">
      <Upload size={20} />
      Choose Image
    </div>

    <p className="mt-5 text-sm text-gray-500">
      Supports JPG, JPEG and PNG • Max 10MB
    </p>

    {formState.image && (
      <div className="mt-6 rounded-2xl border border-green-200 bg-green-100 p-4">

        <div className="flex items-center justify-center gap-2">

          <span className="text-xl">✅</span>

          <span className="font-semibold text-green-700">
            Image Uploaded Successfully
          </span>

        </div>

        <p className="mt-2 break-all text-gray-700">
          {formState.image.name}
        </p>

      </div>
    )}

  </div>

</div>

{/* Symptoms Card */}
<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 p-8 mb-6 hover:shadow-2xl transition-all duration-300">

  <div className="flex items-center gap-3 mb-6">
    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
      📝
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Describe Symptoms
      </h2>

      <p className="text-gray-500 text-sm">
        Explain what you observe on the crop. More details improve the AI diagnosis.
      </p>
    </div>
  </div>

  <div className="relative">

    <textarea
      value={formState.symptoms}
      onChange={(e) =>
        setFormState((prev) => ({
          ...prev,
          symptoms: e.target.value,
        }))
      }
      placeholder="Example: Brown spots on leaves, yellow edges, wilting, fungal patches, insects visible..."
      rows={7}
      className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-5 pr-16 text-lg text-gray-800 outline-none resize-none transition-all duration-300 focus:border-green-500 focus:ring-4 focus:ring-green-100"
    />

    <button
      className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300"
      aria-label="Voice input"
      title="Voice input (Coming Soon)"
    >
      <Mic size={22} />
    </button>

  </div>

  <div className="mt-4 flex items-center justify-between text-sm">

    <span className="text-gray-500">
      💡 Tip: Mention leaf color, spots, insects, stem damage or fruit condition.
    </span>

    <span className="text-green-600 font-semibold">
      {formState.symptoms.length} characters
    </span>

  </div>

</div>

{/* Location Card */}
<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 p-8 mb-6 hover:shadow-2xl transition-all duration-300">

  <div className="flex items-center gap-3 mb-6">

    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
      <MapPin className="text-green-600" size={24} />
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Farm Location
      </h2>

      <p className="text-gray-500 text-sm">
        We use your location for weather analysis and disease prediction.
      </p>
    </div>

  </div>

  {!useManualLocation ? (
    <>

      <button
        onClick={() => {
          setUseManualLocation(false);
          requestLocation();
        }}
        disabled={geoState.loading}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white text-lg font-bold shadow-lg hover:scale-[1.01] transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {geoState.loading
          ? "📍 Detecting your location..."
          : "📍 Use Current Location"}
      </button>

      {geoState.error && (

        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-5">

          <p className="text-red-700 font-medium">
            {geoState.error}
          </p>

          <button
            onClick={() => setUseManualLocation(true)}
            className="mt-3 text-red-600 font-semibold hover:underline"
          >
            Search Location Manually
          </button>

        </div>

      )}

      {geoState.latitude && geoState.longitude && (

        <div className="mt-6">

          <div className="mb-5 rounded-2xl border border-green-200 bg-green-100 p-4">

            <p className="font-semibold text-green-700">
              ✅ Location detected successfully
            </p>

          </div>

          <div className="space-y-5">

            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location
              </label>

              <input
                type="text"
                value={geoState.location || ""}
                readOnly
                className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-gray-800"
              />

            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Latitude
                </label>

                <input
                  type="text"
                  value={geoState.latitude.toFixed(6)}
                  readOnly
                  className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-gray-800"
                />

              </div>

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Longitude
                </label>

                <input
                  type="text"
                  value={geoState.longitude.toFixed(6)}
                  readOnly
                  className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-gray-800"
                />

              </div>

            </div>

          </div>

        </div>

      )}

    </>

  ) : (

    <div className="space-y-5">

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Search Location
        </label>

        <input
          type="text"
          value={manualLocation}
          onChange={(e) => setManualLocation(e.target.value)}
          placeholder="Enter city, district or state..."
          className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
        />

      </div>

      <div className="grid grid-cols-2 gap-4">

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
          className="py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold shadow-lg hover:scale-[1.02] transition-all"
        >
          Search
        </button>

        <button
          onClick={() => setUseManualLocation(false)}
          className="py-4 rounded-2xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-all"
        >
          Cancel
        </button>

      </div>

    </div>

  )}

</div>

{/* Soil Values Card */}
<div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 p-8 mb-6 hover:shadow-2xl transition-all duration-300">

  <div className="flex items-center gap-3 mb-6">

    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl">
      🌱
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Soil Health
      </h2>

      <p className="text-gray-500 text-sm">
        These values are optional but improve AI recommendations.
      </p>
    </div>

  </div>

  <div className="grid md:grid-cols-2 gap-5">

    <div>

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Soil pH
      </label>

      <input
        type="number"
        value={formState.ph ?? ""}
        onChange={(e) => {
          const val = e.target.value === "" ? null : parseFloat(e.target.value);
          setFormState((prev) => ({
            ...prev,
            ph: val,
          }));
        }}
        placeholder="e.g. 6.5"
        className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
      />

    </div>

    <div>

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Nitrogen (N)
      </label>

      <input
        type="number"
        value={formState.nitrogen ?? ""}
        onChange={(e) => {
          const val = e.target.value === "" ? null : parseFloat(e.target.value);
          setFormState((prev) => ({
            ...prev,
            nitrogen: val,
          }));
        }}
        placeholder="e.g. 50 ppm"
        className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
      />

    </div>

    <div>

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Phosphorus (P)
      </label>

      <input
        type="number"
        value={formState.phosphorus ?? ""}
        onChange={(e) => {
          const val = e.target.value === "" ? null : parseFloat(e.target.value);
          setFormState((prev) => ({
            ...prev,
            phosphorus: val,
          }));
        }}
        placeholder="e.g. 25 ppm"
        className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
      />

    </div>

    <div>

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Potassium (K)
      </label>

      <input
        type="number"
        value={formState.potassium ?? ""}
        onChange={(e) => {
          const val = e.target.value === "" ? null : parseFloat(e.target.value);
          setFormState((prev) => ({
            ...prev,
            potassium: val,
          }));
        }}
        placeholder="e.g. 150 ppm"
        className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
      />

    </div>

    <div className="md:col-span-2">

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Moisture (%)
      </label>

      <input
        type="number"
        value={formState.moisture ?? ""}
        onChange={(e) => {
          const val = e.target.value === "" ? null : parseFloat(e.target.value);
          setFormState((prev) => ({
            ...prev,
            moisture: val,
          }));
        }}
        placeholder="e.g. 25%"
        className="w-full rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-lg outline-none transition-all focus:ring-4 focus:ring-green-100 focus:border-green-500"
      />

    </div>

  </div>

  <div className="mt-6 rounded-2xl bg-green-50 border border-green-100 p-5">

    <h3 className="font-bold text-green-700 mb-2">
      💡 Pro Tip
    </h3>

    <p className="text-gray-600">
      If you don't know these values, leave them empty. FarmAssist AI will still
      provide a diagnosis based on the crop image, symptoms, and location.
    </p>

  </div>

</div>

{/* Analyze Button */}
<div className="mb-8">

  <button
    onClick={() => {
      if (!formState.crop) {
        alert("Please select a crop");
        return;
      }

      if (!geoState.latitude || !geoState.longitude) {
        alert("Please provide location information");
        return;
      }

      setFormState((prev) => ({
        ...prev,
        latitude: geoState.latitude,
        longitude: geoState.longitude,
        location: geoState.location || "",
      }));

      setShowResults(true);
    }}
    className="group relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 px-8 py-6 text-xl font-bold text-white shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-green-300 focus:outline-none focus:ring-4 focus:ring-green-200"
  >

    <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <span className="relative flex items-center justify-center gap-3">

      🤖

      Analyze Crop with AI

      ✨

    </span>

  </button>

  <p className="mt-4 text-center text-sm text-gray-500">
    AI-powered disease detection • Weather insights • Soil recommendations
  </p>

</div>

{/* Results Section */}
{showResults && (
  <div className="space-y-6 animate-in fade-in duration-500">

    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold text-gray-800">
        🧠 AI Analysis Report
      </h2>

      <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
        Analysis Complete
      </span>
    </div>

    {/* Disease */}

    <div className="bg-white rounded-3xl shadow-xl border border-green-100 p-8">

      <div className="flex items-center justify-between mb-5">

        <h3 className="text-2xl font-bold">
          🌾 Disease Detection
        </h3>

        <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold">
          High Risk
        </span>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div>

          <p className="text-gray-500">
            Detected Disease
          </p>

          <h1 className="text-4xl font-extrabold text-green-700 mt-1">
            Leaf Spot
          </h1>

        </div>

        <div>

          <p className="text-gray-500">
            Confidence
          </p>

          <h1 className="text-4xl font-extrabold text-green-700 mt-1">
            87%
          </h1>

        </div>

      </div>

      <div className="mt-8">

        <h4 className="font-bold text-lg mb-3">
          Possible Causes
        </h4>

        <ul className="space-y-2 text-gray-700">

          <li>✔ High humidity</li>

          <li>✔ Fungal infection</li>

          <li>✔ Poor air circulation</li>

        </ul>

      </div>

    </div>

    {/* Weather */}

    <div className="grid md:grid-cols-3 gap-5">

      <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-6">

        <div className="text-4xl mb-2">
          🌤️
        </div>

        <h4 className="font-bold text-lg">
          Weather
        </h4>

        <p className="text-gray-600 mt-3">
          Partly Cloudy
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-orange-100 p-6">

        <div className="text-4xl mb-2">
          🌡️
        </div>

        <h4 className="font-bold text-lg">
          Temperature
        </h4>

        <p className="text-gray-600 mt-3">
          28°C
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-cyan-100 p-6">

        <div className="text-4xl mb-2">
          💧
        </div>

        <h4 className="font-bold text-lg">
          Humidity
        </h4>

        <p className="text-gray-600 mt-3">
          65%
        </p>

      </div>

    </div>

    {/* Soil */}

    <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 p-8">

      <h3 className="text-2xl font-bold mb-6">
        🌱 Soil Health
      </h3>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="rounded-xl bg-green-50 p-5">

          <p className="text-sm text-gray-500">
            pH
          </p>

          <h2 className="text-3xl font-bold text-green-700">
            {formState.ph || "6.5"}
          </h2>

        </div>

        <div className="rounded-xl bg-blue-50 p-5">

          <p className="text-sm text-gray-500">
            Moisture
          </p>

          <h2 className="text-3xl font-bold text-blue-700">
            {formState.moisture || "25"}%
          </h2>

        </div>

      </div>

    </div>

    {/* Recommendations */}

    <div className="bg-white rounded-3xl shadow-xl border border-green-100 p-8">

      <h3 className="text-2xl font-bold mb-5">

        💊 Recommendations

      </h3>

      <div className="space-y-4">

        <div className="rounded-xl bg-green-50 p-5">

          <h4 className="font-bold mb-2">

            Fertilizer

          </h4>

          <p>

            Apply NPK 20:20:20 at 50 kg/hectare.

          </p>

        </div>

        <div className="rounded-xl bg-blue-50 p-5">

          <h4 className="font-bold mb-2">

            Irrigation

          </h4>

          <p>

            Irrigate every 3–4 days while maintaining 20–30% soil moisture.

          </p>

        </div>

        <div className="rounded-xl bg-yellow-50 p-5">

          <h4 className="font-bold mb-2">

            Prevention

          </h4>

          <ul className="space-y-2">

            <li>✔ Remove infected leaves</li>

            <li>✔ Improve air circulation</li>

            <li>✔ Monitor crop weekly</li>

          </ul>

        </div>

      </div>

    </div>

    {/* Download */}

    <button

      className="w-full py-5 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 text-white text-xl font-bold hover:scale-[1.02] transition-all shadow-xl"

    >

      📄 Download Farming Report

    </button>

  </div>
        )}

      </div>
    </div>
  );
}