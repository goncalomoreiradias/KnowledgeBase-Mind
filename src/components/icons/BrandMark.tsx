import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Bespoke architectural meridian monogram for MindAtlas.
 * Precision geometric hairlines inside a deep obsidian frame — no gradients, no generic clipart.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="0.5"
      y="0.5"
      width="35"
      height="35"
      rx="9"
      fill="#111110"
      stroke="rgba(255,255,255,0.12)"
    />
    {/* Subtle outer meridian circle */}
    <circle
      cx="18"
      cy="18"
      r="10.5"
      stroke="rgba(250,250,248,0.28)"
      strokeWidth="1"
    />
    {/* Tilted orbital ellipse representing relational knowledge */}
    <ellipse
      cx="18"
      cy="18"
      rx="10.5"
      ry="4.6"
      transform="rotate(-32 18 18)"
      stroke="rgba(250,250,248,0.72)"
      strokeWidth="1.15"
    />
    {/* Architectural cross-axis */}
    <line
      x1="18"
      y1="6.5"
      x2="18"
      y2="29.5"
      stroke="rgba(250,250,248,0.22)"
      strokeWidth="0.9"
    />
    {/* Three precision relational nodes */}
    <circle cx="18" cy="18" r="2.1" fill="#FAFAF8" />
    <circle cx="25.8" cy="13.1" r="1.45" fill="#C9A86A" />
    <circle cx="10.2" cy="22.9" r="1.35" fill="#FAFAF8" fillOpacity="0.82" />
  </svg>
);
