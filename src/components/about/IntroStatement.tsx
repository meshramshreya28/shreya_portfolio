'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function IntroStatement() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative w-full py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 bg-[#F4F1EB] text-[#0A0A0A] overflow-hidden select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col justify-between">
        
        {/* Section Header Meta */}
        <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-5 mb-16 sm:mb-24">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[#929292]">
            <span className="text-[#0A0A0A] font-medium">01 // MANIFESTO</span>
            <span>/</span>
            <span>DIGITAL CRAFTSMANSHIP & CODE</span>
          </div>

          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#929292] hidden sm:inline">
            EST. 2024 — 2026
          </span>
        </div>

        {/* 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Monumental Editorial Heading */}
          <div className="col-span-1 lg:col-span-8 flex flex-col">
            <motion.div style={{ y: y1 }} className="flex flex-col">
              <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#0A0A0A] leading-[0.92]">
                BUILDING DIGITAL <br />
                <span className="font-editorial-serif lowercase font-normal text-[#929292] tracking-normal inline-block pr-3">
                  experiences through
                </span> <br />
                DESIGN & CODE
              </h2>
            </motion.div>
          </div>

          {/* Technical Thesis & Details Column */}
          <motion.div
            style={{ y: y2 }}
            className="col-span-1 lg:col-span-4 flex flex-col justify-between gap-8 pt-2 lg:pt-4 lg:border-l lg:border-[#E5E2DC] lg:pl-10"
          >
            <div className="flex flex-col gap-6">
              <span className="font-mono text-xs tracking-[0.24em] uppercase text-[#0A0A0A] font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />
                THE DISCIPLINE
              </span>

              <p className="text-base sm:text-lg leading-relaxed text-[#151515] font-sans font-normal">
                Modern web applications should feel tangible. I treat code not merely as functional instructions, but as structural material—sculpting fluid transitions, typographic balance, and responsive layout systems that respond immediately to human touch.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#929292] font-sans">
                By uniting meticulous interaction design with production-grade frontend engineering, every interface delivers uncompromising performance, measured clarity, and memorable tactile presence.
              </p>
            </div>

            {/* Principles Index Matrix */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#E5E2DC] font-mono text-[11px] tracking-wider uppercase text-[#151515]">
              <div>
                <span className="block text-[#929292] text-[10px]">01 / PERFORMANCE</span>
                <span className="font-medium">60FPS RENDER PIPELINE</span>
              </div>
              <div>
                <span className="block text-[#929292] text-[10px]">02 / RESTRAINT</span>
                <span className="font-medium">MONOCHROME SYSTEM</span>
              </div>
              <div>
                <span className="block text-[#929292] text-[10px]">03 / STRUCTURE</span>
                <span className="font-medium">12-COL EDITORIAL GRID</span>
              </div>
              <div>
                <span className="block text-[#929292] text-[10px]">04 / MOTION</span>
                <span className="font-medium">SPRING DYNAMICS</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Technical Spec Bar on Warm White */}
        <div className="mt-20 sm:mt-28 pt-6 border-t border-[#E5E2DC] grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#929292]">
          <div className="flex flex-col gap-1">
            <span className="text-[#0A0A0A] font-medium">[ 01 ] TYPE SYSTEM</span>
            <span>GEIST SANS · INSTRUMENT SERIF</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[#0A0A0A] font-medium">[ 02 ] CORE ENGINE</span>
            <span>REACT 19 · NEXT.JS ARCHITECTURE</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[#0A0A0A] font-medium">[ 03 ] INERTIA</span>
            <span>LENIS NORMALIZED SMOOTH SCROLL</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[#0A0A0A] font-medium">[ 04 ] ACCESSIBILITY</span>
            <span>SEMANTIC HTML5 & ARIA RIGOR</span>
          </div>
        </div>

      </div>
    </section>
  );
}
