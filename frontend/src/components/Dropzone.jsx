import React from 'react';

// import { useDropzone } from 'react-dropzone'; // Removed unused import 
// Actually, react-dropzone is very standard. I'll install it as it saves time.
// For now, I'll write the code assuming I'll install it in the next step or use native.
// Native is safer given the npm issues. I'll use native onDrop.

import { Upload, X } from 'lucide-react';

export default function Dropzone({ onFileSelect, selectedFile, onClear }) {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const headers = e.dataTransfer.files;
    if (headers && headers.length > 0) {
      const file = headers[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  if (selectedFile) {
    return (
      <div className="relative w-full h-64 border border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50 overflow-hidden group transition-all duration-300">
        <img 
          src={URL.createObjectURL(selectedFile)} 
          alt="Preview" 
          className="w-full h-full object-contain opacity-90 transition-opacity group-hover:opacity-100" 
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <button 
          onClick={onClear}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-sm hover:scale-105 transition-transform text-gray-500 hover:text-red-500"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div 
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="w-full h-64 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:border-gray-400 hover:bg-gray-50 cursor-pointer group"
      onClick={() => document.getElementById('file-input').click()}
    >
      <input 
        type="file" 
        id="file-input" 
        className="hidden" 
        accept="image/*"
        onChange={handleFileInput}
      />
      <div className="p-4 bg-gray-100 rounded-full group-hover:scale-110 transition-transform duration-300">
        <Upload className="w-8 h-8 text-gray-400 group-hover:text-black transition-colors" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-600">Click to upload or drag and drop</p>
        <p className="text-xs text-gray-400 mt-1">PNG, JPG recommended</p>
      </div>
    </div>
  );
}
