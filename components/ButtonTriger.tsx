'use client';

import React from 'react';

interface VibrateButtonProps {
  duration?: number | number[];
  label?: string;
}

export default function VibrateButton({ 
  duration = 200, 
  label = 'Getarkan HP' 
}: VibrateButtonProps) {

  const handleVibrate = () => {
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    console.log("Browser mendukung getar!");
    navigator.vibrate(200);
  } else {
    console.log("Browser TIDAK mendukung getar.");
  }
};

  return (
    <button
      onClick={handleVibrate}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all active:scale-95"
    >
      {label}
    </button>
  );
}