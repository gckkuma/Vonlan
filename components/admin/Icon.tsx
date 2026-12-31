import React from 'react';

/** Small brand mark shown in the admin header/nav. */
export function Icon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="16" fill="#2A9341" />
      <path
        d="M18 20 L32 45 L46 20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
