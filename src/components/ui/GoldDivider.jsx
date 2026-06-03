import React from 'react';

export default function GoldDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center my-8 ${className}`}>
      {/* Left side line */}
      <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
      
      {/* Center Floral Ornament */}
      <div className="mx-3 text-gold animate-float">
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Elegant floral / diamond pattern */}
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="currentColor" fillOpacity="0.1" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 5V7" />
          <path d="M12 17V19" />
          <path d="M5 12H7" />
          <path d="M17 12H19" />
        </svg>
      </div>

      {/* Right side line */}
      <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
