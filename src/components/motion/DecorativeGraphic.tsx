'use client';

import React from 'react';
import { motion, MotionStyle } from 'framer-motion';

export type GraphicPlacement =
  | 'edge-left'           // Entering partially from left viewport edge
  | 'edge-right'          // Entering partially from right viewport edge
  | 'behind-heading'     // Sitting directly behind headings
  | 'section-boundary'   // Spanning across section boundaries
  | 'hero-atmosphere'    // Hero prominent atmospheric backdrop
  | 'corner-bottom-right'
  | 'corner-top-left'
  | 'custom';

export interface DecorativeGraphicProps {
  src: string;
  alt?: string;
  placement?: GraphicPlacement;
  className?: string;
  width?: number | string;
  height?: number | string;
  opacity?: number;
  rotate?: number;
  scale?: number;
  float?: boolean;        // Subtle organic float animation
  floatDuration?: number;
  style?: React.CSSProperties;
  blendMode?: 'normal' | 'screen' | 'lighten' | 'plus-lighter';
}

const placementClasses: Record<GraphicPlacement, string> = {
  'edge-left': 'absolute -left-[12vw] sm:-left-[10vw] top-[15%] pointer-events-none z-0',
  'edge-right': 'absolute -right-[12vw] sm:-right-[10vw] top-[20%] pointer-events-none z-0',
  'behind-heading': 'absolute left-1/2 -translate-x-1/2 -top-[25%] pointer-events-none z-0',
  'section-boundary': 'absolute left-1/2 -translate-x-1/2 -bottom-[20vh] pointer-events-none z-10',
  'hero-atmosphere': 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0',
  'corner-bottom-right': 'absolute -right-[8vw] -bottom-[10vh] pointer-events-none z-0',
  'corner-top-left': 'absolute -left-[8vw] -top-[10vh] pointer-events-none z-0',
  'custom': 'absolute pointer-events-none z-0',
};

export default function DecorativeGraphic({
  src,
  alt = 'Atmospheric graphic accent',
  placement = 'custom',
  className = '',
  width = 'auto',
  height = 'auto',
  opacity = 0.85,
  rotate = 0,
  scale = 1,
  float = false,
  floatDuration = 18,
  style = {},
  blendMode = 'normal',
}: DecorativeGraphicProps) {
  const basePlacement = placementClasses[placement] || placementClasses.custom;

  const floatAnimation = float
    ? {
        y: [0, -18, 12, 0],
        x: [0, 10, -10, 0],
        rotate: [rotate, rotate + 2.5, rotate - 2, rotate],
      }
    : undefined;

  const motionStyle: MotionStyle = {
    opacity,
    mixBlendMode: blendMode,
    ...style,
  };

  return (
    <div className={`${basePlacement} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        initial={{ scale, rotate }}
        animate={floatAnimation}
        transition={
          float
            ? {
                duration: floatDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : undefined
        }
        style={motionStyle}
        className="max-w-none select-none object-contain pointer-events-none"
        width={typeof width === 'number' ? width : undefined}
        height={typeof height === 'number' ? height : undefined}
      />
    </div>
  );
}
