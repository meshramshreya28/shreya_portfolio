'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, Code2, Sparkles } from 'lucide-react';
import { usePreloader } from '@/context/PreloaderContext';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isHeroReady } = usePreloader();

  // GSAP Animation Target Refs
  const metaRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const accentRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  // Parallax scroll on portrait and content
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.8, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  // GSAP Sequential Reveal Timeline triggered on isHeroReady
  useEffect(() => {
    if (
      !containerRef.current ||
      !metaRef.current ||
      !line1Ref.current ||
      !line2Ref.current ||
      !accentRef.current ||
      !roleRef.current ||
      !descRef.current ||
      !specsRef.current ||
      !bottomBarRef.current
    ) {
      return;
    }

    const containerEl = containerRef.current;
    const metaEl = metaRef.current;
    const line1El = line1Ref.current;
    const line2El = line2Ref.current;
    const accentEl = accentRef.current;
    const roleEl = roleRef.current;
    const descEl = descRef.current;
    const specsEl = specsRef.current;
    const bottomBarEl = bottomBarRef.current;

    // While preloader is active, keep elements initially hidden
    if (!isHeroReady) {
      gsap.set([metaEl, descEl, specsEl, bottomBarEl], { opacity: 0, y: 15 });
      gsap.set([line1El, line2El, accentEl, roleEl], { yPercent: 105, opacity: 0 });
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(
        [metaEl, line1El, line2El, accentEl, roleEl, descEl, specsEl, bottomBarEl],
        { opacity: 1, y: 0, yPercent: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: 0.05,
      });

      tl
        // 1. Metadata appears
        .fromTo(
          metaEl,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 }
        )
        // 2. First hero line (SHREYA) reveals from behind line-mask
        .fromTo(
          line1El,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8 },
          '-=0.25'
        )
        // 3. Second hero line (MESHRAM) reveals from behind line-mask
        .fromTo(
          line2El,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8 },
          '-=0.55'
        )
        // 4. Serif accent phrase (*creative*) reveals
        .fromTo(
          accentEl,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        )
        // 5. Role label (WEB DEVELOPER) reveals
        .fromTo(
          roleEl,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        )
        // 6. Supporting text paragraph appears
        .fromTo(
          descEl,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.4'
        )
        // 7. Location and practice metadata appear
        .fromTo(
          specsEl,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.5'
        )
        // 8. Technical ticker & scroll indicator appear last
        .fromTo(
          bottomBarEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.35'
        );
    }, containerEl);

    return () => ctx.revert();
  }, [isHeroReady]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen min-h-[100dvh] max-h-[100dvh] bg-[#0A0A0A] text-[#F4F1EB] overflow-hidden select-none flex flex-col justify-between"
    >
      {/* ========================================================================= */}
      {/* 1. CINEMATIC MONOCHROME PORTRAIT INTEGRATION                             */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#0A0A0A]">
        <motion.div
          style={{ scale: imageScale }}
          className="w-full h-full relative"
        >
          <img
            src="/hero/shreya_hero_bg.png"
            alt="Shreya Meshram Portrait"
            className="w-full h-full object-cover object-[48%_25%] sm:object-[28%_center] lg:object-contain lg:object-left pointer-events-none select-none grayscale contrast-125 brightness-90 opacity-80"
            loading="eager"
          />

          {/* Deep monochrome linear gradients ensuring complete contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 via-35% to-transparent lg:hidden pointer-events-none" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-[#0A0A0A]/40 to-[#0A0A0A] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-transparent to-[#0A0A0A] pointer-events-none" />
        </motion.div>
      </div>

      {/* Top spacer for fixed header */}
      <div className="w-full h-20 sm:h-24 shrink-0 relative z-10" />

      {/* ========================================================================= */}
      {/* 2. MAIN EDITORIAL COMPOSITION (12-COLUMN ASYMMETRICAL GRID)              */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
        className="relative z-10 w-full px-5 sm:px-8 md:px-12 flex-1 flex flex-col justify-center max-w-[1720px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          
          {/* Left Column Spacer / Mobile Portrait Anchor */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

          {/* Right Column: Hero Typography & Technical Thesis */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-end z-20 pb-4 lg:pb-8">
            
            {/* Step 1: Index Badge & Metadata */}
            <div
              ref={metaRef}
              className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#929292] uppercase mb-3 sm:mb-5"
            >
              <span className="px-2 py-0.5 border border-[#262626] bg-[#151515] text-[#F4F1EB]">
                EDITION 2026
              </span>
              <span className="text-[#262626]">/</span>
              <span>INDEX: 01 // SELECTED WORKS</span>
            </div>

            {/* Oversized Editorial Heading with Line-Mask Reveals */}
            <div className="flex flex-col select-none py-1">
              {/* Line 1: SHREYA */}
              <div className="overflow-hidden py-0.5">
                <span
                  ref={line1Ref}
                  className="clamp-hero font-display uppercase text-[#F4F1EB] tracking-[-0.045em] block leading-[0.88]"
                >
                  SHREYA
                </span>
              </div>

              {/* Line 2: MESHRAM */}
              <div className="overflow-hidden py-0.5">
                <span
                  ref={line2Ref}
                  className="clamp-hero font-display uppercase text-[#F4F1EB] tracking-[-0.045em] block leading-[0.88]"
                >
                  MESHRAM
                </span>
              </div>

              {/* Line 3: creative WEB DEVELOPER */}
              <div className="overflow-hidden py-1 mt-1 flex items-baseline gap-3 sm:gap-4 flex-wrap">
                <span
                  ref={accentRef}
                  className="font-editorial-serif text-3xl sm:text-5xl lg:text-6xl lowercase font-normal text-[#CCCCCC] tracking-normal inline-block pr-1"
                >
                  creative
                </span>
                <span
                  ref={roleRef}
                  className="font-mono text-xs sm:text-sm lg:text-base tracking-[0.26em] uppercase text-[#F4F1EB] font-medium"
                >
                  WEB DEVELOPER
                </span>
              </div>
            </div>

            {/* Steps 6 & 7: Supporting Statement & Location Metadata */}
            <div className="mt-4 sm:mt-6 max-w-xl grid grid-cols-1 sm:grid-cols-12 gap-4 pt-4 border-t border-[#262626]">
              <div className="sm:col-span-8">
                <p
                  ref={descRef}
                  className="text-base sm:text-lg font-normal leading-relaxed text-[#CCCCCC] font-sans"
                >
                  Engineering fluid digital artifacts, experimental interfaces, and robust web applications with typographic restraint and architectural rigor.
                </p>
              </div>

              <div
                ref={specsRef}
                className="sm:col-span-4 flex flex-col justify-between font-mono text-[11px] text-[#929292] tracking-wider uppercase"
              >
                <div>
                  <span className="block text-[#F4F1EB]">LOCATION</span>
                  <span>INDIA [REMOTE]</span>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className="block text-[#F4F1EB]">PRACTICE</span>
                  <span>WEB ARCHITECTURE</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* 3. TECHNICAL TICKER & HERO BOTTOM BAR (Step 8: Appears Last)             */}
      {/* ========================================================================= */}
      <div
        ref={bottomBarRef}
        className="relative z-10 w-full border-t border-[#262626] bg-[#0A0A0A]/80 backdrop-blur-sm px-5 sm:px-8 md:px-12 py-3 sm:py-4 shrink-0"
      >
        <div className="max-w-[1720px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#929292] uppercase">
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[#CCCCCC]">
              <Code2 className="w-3.5 h-3.5 text-[#F4F1EB]" />
              <span>STACK: NEXT.JS · REACT · TYPESCRIPT · TAILWIND</span>
            </span>
            <span className="hidden md:inline-block text-[#262626]">/</span>
            <span className="hidden md:flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F4F1EB]" />
              <span>INTERACTION: FRAMER MOTION · LENIS</span>
            </span>
          </div>

          <a
            href="#manifesto"
            className="flex items-center gap-2 text-[#F4F1EB] hover:text-[#929292] transition-colors group"
          >
            <span>DISCOVER MANIFESTO</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
