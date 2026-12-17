'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Project } from '@/data/projects';
import { ArrowUpRight, Play, Maximize2 } from 'lucide-react';

interface ProjectShowcaseProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export default function ProjectShowcase({ project, index, onSelect }: ProjectShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const isEven = index % 2 === 0;

  return (
    <article
      ref={containerRef}
      className="relative py-24 sm:py-32 md:py-40 border-b border-[#262626] last:border-b-0 w-full select-none"
    >
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Project Info Column */}
        <motion.div
          style={{ y: yText }}
          className={`col-span-1 lg:col-span-5 flex flex-col gap-6 ${
            isEven ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
          }`}
        >
          {/* Index & Year Stamp */}
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#929292] uppercase">
            <span className="text-[#F4F1EB] font-medium">{project.number} //</span>
            <span>EDITION {project.year}</span>
            <span className="text-[#262626]">/</span>
            <span className="text-[#CCCCCC]">{project.category}</span>
          </div>

          {/* Subtitle in Instrument Serif & Title in Geist Sans Clamp */}
          <div className="flex flex-col">
            <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] font-normal italic mb-1">
              {project.subtitle}
            </span>
            <h3 className="clamp-project font-display uppercase tracking-[-0.04em] text-[#F4F1EB]">
              {project.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg leading-relaxed text-[#CCCCCC] font-sans font-normal max-w-lg">
            {project.description}
          </p>

          {/* Technical Specs Summary */}
          <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#262626] font-mono text-xs tracking-wider uppercase">
            <div>
              <span className="block text-[#929292] text-[10px]">ROLE //</span>
              <span className="text-[#F4F1EB]">{project.role}</span>
            </div>
            <div>
              <span className="block text-[#929292] text-[10px]">METRICS //</span>
              <span className="text-[#F4F1EB]">{project.metrics}</span>
            </div>
          </div>

          {/* Tech Stack Pills (0-2px radius, strictly monochrome) */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-[2px] border border-[#262626] bg-[#151515] font-mono text-[10px] tracking-wider uppercase text-[#CCCCCC] hover:border-[#CCCCCC] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Trigger */}
          <div className="pt-2">
            <button
              onClick={() => onSelect(project)}
              data-cursor="INSPECT"
              className="group inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[#F4F1EB] hover:text-[#CCCCCC] transition-colors py-1 relative"
            >
              <span>EXPLORE ARCHITECTURAL STUDY</span>
              <ArrowUpRight className="w-4 h-4 text-[#F4F1EB] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#F4F1EB] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
            </button>
          </div>
        </motion.div>

        {/* Project Video Frame (12-col asymmetric, 0-4px border radius, strictly monochrome) */}
        <div
          className={`col-span-1 lg:col-span-7 w-full ${
            isEven ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="relative border border-[#262626] bg-[#151515] rounded-[4px] overflow-hidden group">
            
            {/* Top Minimal Browser Bezel */}
            <div className="h-8 px-4 bg-[#151515] border-b border-[#262626] flex items-center justify-between font-mono text-[10px] text-[#929292] tracking-wider">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#CCCCCC]" />
                <span className="w-2 h-2 rounded-full bg-[#262626]" />
                <span className="w-2 h-2 rounded-full bg-[#262626]" />
              </div>
              <span className="lowercase text-[#CCCCCC]/70">
                https://{project.id}.shreyameshram.dev
              </span>
              <button
                onClick={() => onSelect(project)}
                className="hover:text-[#F4F1EB] transition-colors flex items-center gap-1"
                title="Expand Study"
              >
                <Maximize2 className="w-3 h-3" />
              </button>
            </div>

            {/* Video Canvas Container with Subtle Parallax */}
            <div
              className="relative w-full aspect-[16/10] overflow-hidden bg-[#0A0A0A] cursor-pointer"
              onClick={() => onSelect(project)}
              data-cursor="INSPECT"
            >
              <motion.div
                style={{ y: yImage }}
                className="w-full h-[108%] -top-[4%] relative"
              >
                <video
                  ref={videoRef}
                  src={project.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700"
                />

                {/* Video status indicator */}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 bg-[#0A0A0A]/80 border border-[#262626] font-mono text-[9px] tracking-widest text-[#929292] uppercase flex items-center gap-1.5 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB] animate-pulse" />
                  <span>RECORDED RUNTIME // 60FPS</span>
                </div>
              </motion.div>

              {/* Hover Overlay Hint */}
              <div className="absolute inset-0 bg-[#0A0A0A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <div className="px-4 py-2 border border-[#F4F1EB] bg-[#0A0A0A]/90 font-mono text-xs tracking-[0.2em] uppercase text-[#F4F1EB] flex items-center gap-2">
                  <span>INSPECT SYSTEM ARCHITECTURE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </article>
  );
}
