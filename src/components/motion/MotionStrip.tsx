'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function MotionStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);

  const items = [
    'CREATIVE DEVELOPMENT',
    'FRONTEND ARCHITECTURE',
    'TACTILE INTERACTION',
    'TYPOGRAPHIC RESTRAINT',
    'DIGITAL ARTIFACTS',
  ];

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 overflow-hidden bg-[#0A0A0A] text-[#F4F1EB] border-y border-[#262626] flex flex-col justify-center gap-4 sm:gap-6 select-none relative"
    >
      {/* Row 1: Solid Monospace / Sans Kinetic Run */}
      <motion.div style={{ x: x1 }} className="whitespace-nowrap flex items-center gap-8 w-max">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-8 font-display font-medium text-4xl sm:text-6xl md:text-7xl tracking-[-0.04em] uppercase"
          >
            {items.map((item, idx) => (
              <span key={idx} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="font-editorial-serif text-[0.8em] font-normal italic text-[#CCCCCC]">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Row 2: Ghost Outline Kinetic Run */}
      <motion.div
        style={{ x: x2 }}
        className="whitespace-nowrap flex items-center gap-8 w-max ml-[-20vw]"
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-8 font-display font-medium text-4xl sm:text-6xl md:text-7xl tracking-[-0.04em] uppercase text-transparent"
            style={{ WebkitTextStroke: '1px rgba(244, 241, 235, 0.25)' }}
          >
            {items.map((item, idx) => (
              <span key={idx} className="flex items-center gap-8">
                <span>{item}</span>
                <span
                  className="font-mono text-xs tracking-widest text-[#929292]"
                  style={{ WebkitTextStroke: '0px' }}
                >
                  [ 2026 ]
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
