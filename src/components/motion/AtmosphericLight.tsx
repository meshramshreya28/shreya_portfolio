'use client';

import React from 'react';
import DecorativeGraphic, { GraphicPlacement } from './DecorativeGraphic';

interface AtmosphericLightProps {
  variant?: 'hero' | 'section-left' | 'section-right' | 'section-split' | 'subtle';
  className?: string;
  // Optional asset override if specific graphic file is passed
  assetSrc?: string;
}

/**
 * Atmospheric decorative layer.
 * Replaces generic CSS gradient blobs with slots for exact blue-violet transparent graphic assets.
 * Preserves the dark base while positioning artwork at authentic scales and boundaries.
 */
export default function AtmosphericLight({
  variant = 'hero',
  className = '',
  assetSrc,
}: AtmosphericLightProps) {
  // If an asset source is provided (e.g., from /public/graphics/), render the exact artwork component
  if (assetSrc) {
    let placement: GraphicPlacement = 'custom';
    if (variant === 'section-left') placement = 'edge-left';
    else if (variant === 'section-right') placement = 'edge-right';
    else if (variant === 'hero') placement = 'hero-atmosphere';
    else if (variant === 'section-split') placement = 'section-boundary';

    return (
      <div className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}>
        <DecorativeGraphic
          src={assetSrc}
          placement={placement}
          float={false}
        />
      </div>
    );
  }

  // When no asset is loaded yet, keep the dark base pure and uncluttered (no CSS gradient blobs)
  return null;
}
