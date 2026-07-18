'use client';

import React from 'react';

export function Header() {
  return (
    <div className="bg-green-600 text-white py-8 px-4 mb-8 rounded-lg">
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="text-4xl">🌾</span>
        <h1 className="text-3xl md:text-4xl font-bold">FarmAssist AI</h1>
      </div>
      <p className="text-center text-lg text-green-100">
        AI Farming Assistant
      </p>
    </div>
  );
}
