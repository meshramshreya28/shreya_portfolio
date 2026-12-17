'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { User, Terminal, Compass, BookOpen, Music } from 'lucide-react';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [25, -25]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 bg-[#F4F1EB] text-[#0A0A0A] select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#E5E2DC] pb-8">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#929292] block mb-3">
              06 // PROFILE & PHILOSOPHY
            </span>
            <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#0A0A0A]">
              THE DEVELOPER
            </h2>
            <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] italic font-normal block mt-2">
              intersection of engineering rigor and aesthetic restraint
            </span>
          </div>

          <p className="font-mono text-xs tracking-widest text-[#929292] uppercase max-w-xs text-left md:text-right">
            [ SHREYA MESHRAM // DOSSIER ]
          </p>
        </div>

        {/* 12-Column Editorial Magazine Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Longform Editorial Narrative */}
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-8">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display uppercase leading-[0.96] tracking-[-0.035em] text-[#0A0A0A]">
              ENGINEERING DIGITAL PRESENCE <br />
              <span className="font-editorial-serif lowercase font-normal text-[#929292] tracking-normal">
                with measured
              </span>{' '}
              PRECISION & INTENT.
            </h3>

            <div className="flex flex-col gap-6 text-base sm:text-lg leading-relaxed text-[#151515] font-sans font-normal">
              <p>
                I am a Web Developer based in India, dedicated to engineering interfaces that feel as refined to use as they are robustly built. I bridge the traditionally divided worlds of design sensibility and software architecture—ensuring that every pixel, transition, and layout calculation serves a coherent purpose.
              </p>

              <p>
                My design philosophy is grounded in Swiss modernism, typographic scale, and deliberate restraint. Rather than leaning on superficial trends or saturated color gradients, I let typography, whitespace, and kinetic interaction communicate hierarchy and intent.
              </p>

              <p className="text-[#929292]">
                Behind the visual layer lies a strict commitment to frontend engineering best practices: write semantic and accessible HTML, eliminate unnecessary client-side dependencies, optimize critical rendering paths, and ensure fluid 60FPS motion across all devices.
              </p>
            </div>

            {/* Quick Principles Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E5E2DC] font-mono text-[11px] tracking-wider uppercase">
              <div className="p-4 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-1">
                <span className="text-[#929292]">ETHOS 01 //</span>
                <span className="font-medium text-[#0A0A0A]">RADICAL RESTRAINT</span>
                <span className="text-[#929292] text-[10px] lowercase">clarity over decoration</span>
              </div>
              <div className="p-4 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-1">
                <span className="text-[#929292]">ETHOS 02 //</span>
                <span className="font-medium text-[#0A0A0A]">TACTILE INERTIA</span>
                <span className="text-[#929292] text-[10px] lowercase">physical spring models</span>
              </div>
              <div className="p-4 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-1">
                <span className="text-[#929292]">ETHOS 03 //</span>
                <span className="font-medium text-[#0A0A0A]">ZERO COMPROMISE</span>
                <span className="text-[#929292] text-[10px] lowercase">sub-100ms response targets</span>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Dossier Card */}
          <motion.div
            style={{ y: y1 }}
            className="col-span-1 lg:col-span-5 flex flex-col gap-6 p-6 sm:p-8 border border-[#E5E2DC] bg-[#EAE7E0] rounded-[2px]"
          >
            <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#0A0A0A] uppercase font-semibold">
                <User className="w-4 h-4 text-[#0A0A0A]" />
                <span>DEVELOPER DOSSIER</span>
              </div>
              <span className="font-mono text-[10px] text-[#929292] uppercase">
                ID // SM-2026
              </span>
            </div>

            <div className="flex flex-col gap-4 font-mono text-xs tracking-wider uppercase">
              <div className="flex flex-col gap-1 border-b border-[#E5E2DC] pb-3">
                <span className="text-[#929292] text-[10px]">FULL NAME //</span>
                <span className="text-[#0A0A0A] font-medium text-sm">SHREYA MESHRAM</span>
              </div>

              <div className="flex flex-col gap-1 border-b border-[#E5E2DC] pb-3">
                <span className="text-[#929292] text-[10px]">LOCATION & TIMEZONE //</span>
                <span className="text-[#0A0A0A] font-medium">MUMBAI, INDIA [UTC +05:30]</span>
              </div>

              <div className="flex flex-col gap-1 border-b border-[#E5E2DC] pb-3">
                <span className="text-[#929292] text-[10px]">TOOLCHAIN & ENVIRONMENT //</span>
                <span className="text-[#0A0A0A]">VS CODE · NEXT.JS · TAILWIND · ITERM2 · GIT</span>
              </div>

              <div className="flex flex-col gap-1 border-b border-[#E5E2DC] pb-3">
                <span className="text-[#929292] text-[10px]">STUDY & RESEARCH //</span>
                <span className="text-[#0A0A0A]">WEBGL SHADERS · REACT 19 ACTIONS · PERFORMANCE</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#929292] text-[10px]">AUDIO ENVIRONMENT //</span>
                <span className="text-[#0A0A0A] flex items-center gap-2">
                  <Music className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  <span>AMBIENT ELECTRONIC & MODULAR SYNTH</span>
                </span>
              </div>
            </div>

            <div className="mt-4 p-4 border border-[#E5E2DC] bg-[#F4F1EB] font-mono text-[11px] text-[#929292] leading-relaxed uppercase">
              <span className="text-[#0A0A0A] font-medium block mb-1">AVAILABILITY NOTE //</span>
              Open to select contract engagements, innovative freelance web commissions, and forward-thinking frontend engineering roles.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
