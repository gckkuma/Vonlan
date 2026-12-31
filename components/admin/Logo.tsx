import React from 'react';

/** Branded logo shown on the Payload admin login screen. */
export function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden>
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
      <div>
        <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: '-0.01em', color: '#12351A', lineHeight: 1 }}>
          VONLAN
        </div>
        <div style={{ marginTop: 4, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#2A9341' }}>
          Content Manager
        </div>
      </div>
    </div>
  );
}
