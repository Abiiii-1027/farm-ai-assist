'use client';

import React, { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

interface ImageUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
}

export function ImageUpload({ onFileSelect, selectedFile }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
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

      {selectedFile && (
        <p className="text-sm text-gray-600 mt-4">
          Selected: <span className="font-semibold">{selectedFile.name}</span>
        </p>
      )}
    </div>
  );
}
