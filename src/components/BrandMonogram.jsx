import React from 'react';

export function BrandMonogram({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Architectural Octagonal Crest */}
      <path
        d="M32 3L55 12.5V35.5C55 48.2 44.8 57.4 32 61C19.2 57.4 9 48.2 9 35.5V12.5L32 3Z"
        stroke="#D4AF37"
        strokeWidth="2.2"
        fill="#0B192C"
      />
      <path
        d="M32 7.5L50.5 15.2V35C50.5 45.4 42.1 53.2 32 56.3C21.9 53.2 13.5 45.4 13.5 35V15.2L32 7.5Z"
        stroke="#D4AF37"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Architectural Pillar & Monogram 'BE' */}
      <path
        d="M21 20H29.5C32.4 20 34.4 21.6 34.4 24.2C34.4 26.2 33.1 27.6 31.2 28.1C33.6 28.6 35.2 30.3 35.2 32.8C35.2 35.8 33 37.8 29.6 37.8H21V20Z"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="21" y1="28.4" x2="31" y2="28.4" stroke="#D4AF37" strokeWidth="1.8" />
      <path
        d="M38.5 20H45.5M38.5 28.9H44.5M38.5 37.8H45.5M38.5 20V37.8"
        stroke="#E8CC70"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crown Keystone */}
      <path d="M26 14.5H38" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="11.5" r="1.4" fill="#D4AF37" />
      <path d="M23 44.5H41" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
    </svg>
  );
}
