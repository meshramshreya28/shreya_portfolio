'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePreloader } from '@/context/PreloaderContext';

export default function Preloader() {
  const { completePreloader } = usePreloader();
  const [shouldRender, setShouldRender] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const symbolWrapRef = useRef<HTMLDivElement>(null);
  const morphPathRef = useRef<SVGPathElement>(null);
  const orbitRingRef = useRef<SVGCircleElement>(null);
  const innerCoreRef = useRef<SVGGElement>(null);
  const wordmarkStageRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // 1. Accessibility: respects prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      completePreloader();
      setShouldRender(false);
      return;
    }

    const containerEl = containerRef.current;
    const symbolWrapEl = symbolWrapRef.current;
    const morphPathEl = morphPathRef.current;
    const orbitRingEl = orbitRingRef.current;
    const innerCoreEl = innerCoreRef.current;
    const wordmarkStageEl = wordmarkStageRef.current;

    if (
      !containerEl ||
      !symbolWrapEl ||
      !morphPathEl ||
      !orbitRingEl ||
      !innerCoreEl ||
      !wordmarkStageEl
    ) {
      completePreloader();
      setShouldRender(false);
      return;
    }

    // Prevent scrolling while preloader is running
    document.body.style.overflow = 'hidden';

    // SVG Path definitions for continuous geometric morphing
    // Circle state: 4 cubic beziers describing a continuous circular ring
    const circlePathD =
      'M 72 26 C 86 36 86 64 72 74 C 58 84 42 84 28 74 C 14 64 14 36 28 26 C 42 16 58 16 72 26';
    
    // Custom Geometric S Monogram: 4 matching cubic beziers describing an architectural S
    const sMonogramPathD =
      'M 70 24 C 70 12 26 12 26 36 C 26 52 74 48 74 64 C 74 88 30 88 30 76';

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setShouldRender(false);
        },
      });

      // Calculate responsive horizontal offset for S monogram when building SHREYA
      const isMobile = window.innerWidth < 640;
      const sShiftX = isMobile ? -68 : -98;

      // Filter valid letter elements (H, R, E, Y, A)
      const letterEls = lettersRef.current.filter(Boolean) as HTMLSpanElement[];

      // Initial Setup
      masterTl
        .set(containerEl, {
          clipPath: 'inset(0% 0% 0% 0%)',
          autoAlpha: 1,
        })
        .set(symbolWrapEl, {
          x: 0,
          scale: 1,
          autoAlpha: 1,
        })
        .set(morphPathEl, {
          attr: { d: circlePathD },
          rotation: 0,
          transformOrigin: '50% 50%',
        })
        .set(orbitRingEl, {
          rotation: 0,
          scale: 1,
          autoAlpha: 0.85,
          transformOrigin: '50% 50%',
        })
        .set(innerCoreEl, {
          rotation: 0,
          scale: 1,
          autoAlpha: 1,
          transformOrigin: '50% 50%',
        })
        .set(wordmarkStageEl, {
          autoAlpha: 0,
        })
        .set(letterEls, {
          autoAlpha: 0,
          x: -16,
          clipPath: 'inset(0 100% 0 0)',
        });

      // =========================================================================
      // STAGE 01: GEOMETRIC LOADER (0.0s – ~0.95s)
      // Bold geometric circle with mechanical rotating notch and precision orbit
      // =========================================================================
      masterTl
        .to(
          orbitRingEl,
          {
            rotation: 360,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          0
        )
        .to(
          innerCoreEl,
          {
            rotation: 220,
            duration: 0.95,
            ease: 'power3.inOut',
          },
          0
        )
        .to(
          morphPathEl,
          {
            rotation: 45,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          0
        );

      // =========================================================================
      // STAGE 02: CONTINUOUS MORPH INTO "S" MONOGRAM (~0.95s – ~1.50s)
      // No cuts, no disappearances: circle geometry physically morphs into S
      // =========================================================================
      masterTl
        // 1. The outer circle stroke morphs into the architectural S monogram
        .to(
          morphPathEl,
          {
            attr: { d: sMonogramPathD },
            rotation: 0,
            strokeWidth: 7,
            duration: 0.55,
            ease: 'power4.inOut',
          },
          0.95
        )
        // 2. The inner solid core contracts into the center intersection of the S
        .to(
          innerCoreEl,
          {
            scale: 0,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power4.in',
          },
          0.95
        )
        // 3. The orbit ring condenses seamlessly into the monogram perimeter
        .to(
          orbitRingEl,
          {
            scale: 0.65,
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power3.in',
          },
          0.95
        )
        // 4. Subtle scale calibration for monogram lockup
        .to(
          symbolWrapEl,
          {
            scale: isMobile ? 0.72 : 0.82,
            duration: 0.55,
            ease: 'power4.inOut',
          },
          0.95
        );

      // =========================================================================
      // STAGE 03: MONOGRAM EXPANDS INTO "SHREYA" WORDMARK (~1.50s – ~2.10s)
      // S shifts left, remaining letters (H R E Y A) build fluidly to its right
      // =========================================================================
      masterTl
        // Make wordmark stage visible
        .set(wordmarkStageEl, { autoAlpha: 1 }, 1.48)
        // S monogram slides smoothly left to balance the centered wordmark
        .to(
          symbolWrapEl,
          {
            x: sShiftX,
            duration: 0.55,
            ease: 'power4.out',
          },
          1.50
        )
        // Letters (H, R, E, Y, A) reveal progressively from left to right
        .to(
          letterEls,
          {
            autoAlpha: 1,
            x: 0,
            clipPath: 'inset(0 0% 0 0)',
            stagger: 0.055,
            duration: 0.38,
            ease: 'power3.out',
          },
          1.56
        )
        // Refined tracking polish as wordmark settles
        .fromTo(
          wordmarkStageEl,
          { letterSpacing: '0.12em' },
          {
            letterSpacing: isMobile ? '0.18em' : '0.24em',
            duration: 0.5,
            ease: 'power3.out',
          },
          1.56
        );

      // =========================================================================
      // STAGE 04: ARCHITECTURAL BOTTOM-TO-TOP REVEAL (~2.15s – ~2.95s)
      // Panel uncovers the already-rendered homepage from bottom upward
      // =========================================================================
      masterTl
        // Wordmark holds for a brief cinematic beat, then lifts together with panel
        .to(
          [symbolWrapEl, wordmarkStageEl],
          {
            y: -15,
            duration: 0.45,
            ease: 'power2.in',
          },
          2.15
        )
        .to(
          containerEl,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.78,
            ease: 'power4.inOut',
            onStart: () => {
              // Trigger sequential hero reveals as the curtain begins uncovering
              completePreloader();
            },
          },
          2.18
        );
    }, containerEl);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, [completePreloader]);

  if (!shouldRender) return null;

  return (
    <div
      ref={containerRef}
      id="cinematic-preloader"
      className="fixed inset-0 z-[99999] bg-[#090909] text-[#F4F1EB] flex items-center justify-center select-none overflow-hidden pointer-events-auto"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Centered Master Stage */}
      <div className="relative flex items-center justify-center w-full max-w-xl h-40">
        {/* TRANSFORMING GEOMETRIC SVG: Circle -> Custom S Monogram */}
        <div
          ref={symbolWrapRef}
          className="absolute z-20 flex items-center justify-center will-change-transform"
        >
          <svg
            className="w-16 h-16 sm:w-20 sm:h-20 overflow-visible"
            viewBox="0 0 100 100"
            fill="none"
          >
            {/* 1. Inner solid circular core with mechanical aperture notch */}
            <g ref={innerCoreRef} className="origin-center">
              <circle cx="50" cy="50" r="17" fill="#F4F1EB" />
              {/* High-contrast negative space aperture notch */}
              <circle cx="58" cy="42" r="5" fill="#090909" />
              <rect x="49" y="32" width="2" height="10" fill="#090909" />
            </g>

            {/* 2. Primary morphing stroke: Circle -> S Monogram */}
            <path
              ref={morphPathRef}
              d="M 72 26 C 86 36 86 64 72 74 C 58 84 42 84 28 74 C 14 64 14 36 28 26 C 42 16 58 16 72 26"
              stroke="#F4F1EB"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="origin-center"
            />

            {/* 3. Outer precision circular orbit stroke */}
            <circle
              ref={orbitRingRef}
              cx="50"
              cy="50"
              r="40"
              stroke="#F4F1EB"
              strokeWidth="2.5"
              strokeDasharray="160 92"
              fill="none"
              className="origin-center opacity-85"
            />
          </svg>
        </div>

        {/* PROGRESSIVE WORDMARK CONSTRUCTION: H R E Y A to the right of S */}
        <div
          ref={wordmarkStageRef}
          className="absolute z-10 flex items-center pl-6 sm:pl-10 opacity-0 pointer-events-none"
          style={{ transform: 'translateX(28px)' }}
        >
          <div className="flex items-center text-4xl sm:text-6xl md:text-7xl font-display font-medium uppercase tracking-[0.22em] text-[#F4F1EB]">
            {['H', 'R', 'E', 'Y', 'A'].map((letter, index) => (
              <span
                key={letter + index}
                ref={(el) => {
                  lettersRef.current[index] = el;
                }}
                className="inline-block will-change-transform"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
