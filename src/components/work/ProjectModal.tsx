'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/data/projects';
import { X, ArrowUpRight, Code2, CheckCircle2, Cpu, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A0A0A]/90 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#0A0A0A] border border-[#262626] text-[#F4F1EB] flex flex-col overflow-hidden rounded-[4px] shadow-2xl"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#262626] bg-[#151515]">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[#929292]">
              <span className="text-[#F4F1EB] font-medium">{project.number} // ARCHIVE</span>
              <span>/</span>
              <span>{project.category}</span>
            </div>

            <button
              onClick={onClose}
              className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-[#929292] hover:text-[#F4F1EB] px-2.5 py-1 border border-[#262626] bg-[#0A0A0A] hover:bg-[#262626] transition-colors"
            >
              <span>CLOSE</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto p-6 sm:p-10 flex flex-col gap-10">
            {/* Title & Scope */}
            <div className="flex flex-col gap-2">
              <span className="font-editorial-serif text-2xl sm:text-3xl text-[#CCCCCC] font-normal italic">
                {project.subtitle}
              </span>
              <h3 className="font-display text-4xl sm:text-6xl uppercase tracking-[-0.04em] text-[#F4F1EB]">
                {project.title}
              </h3>
            </div>

            {/* Video Preview Canvas */}
            <div className="relative w-full aspect-video bg-[#151515] border border-[#262626] overflow-hidden rounded-[2px]">
              <video
                src={project.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#0A0A0A]/80 border border-[#262626] font-mono text-[10px] tracking-widest text-[#929292] uppercase">
                RECORDED SPEC // 60FPS
              </div>
            </div>

            {/* Technical Metadata Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 border border-[#262626] bg-[#151515] font-mono text-xs tracking-wider uppercase">
              <div className="flex flex-col gap-1">
                <span className="text-[#929292] text-[10px]">ROLE //</span>
                <span className="text-[#F4F1EB] font-medium">{project.role}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#929292] text-[10px]">TIMELINE //</span>
                <span className="text-[#F4F1EB] font-medium">{project.year}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#929292] text-[10px]">PERFORMANCE //</span>
                <span className="text-[#F4F1EB] font-medium">{project.metrics}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#929292] text-[10px]">SYSTEM //</span>
                <span className="text-[#F4F1EB] font-medium">{project.category}</span>
              </div>
            </div>

            {/* In-Depth Overview */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#929292] flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#F4F1EB]" />
                <span>ARCHITECTURAL OVERVIEW</span>
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-[#CCCCCC] font-sans">
                {project.description}
              </p>
            </div>

            {/* Key Technical Highlights */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#929292] flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-[#F4F1EB]" />
                <span>ENGINEERING HIGHLIGHTS</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="p-5 border border-[#262626] bg-[#151515] flex flex-col gap-2 rounded-[2px]"
                  >
                    <span className="font-mono text-[10px] text-[#929292]">
                      [ SPEC 0{idx + 1} ]
                    </span>
                    <p className="text-sm text-[#CCCCCC] leading-relaxed">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#262626]">
              <div className="flex flex-col gap-2 p-5 border border-[#262626] bg-[#151515]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#929292]">
                  THE ARCHITECTURAL CHALLENGE
                </span>
                <p className="text-sm text-[#CCCCCC] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-2 p-5 border border-[#262626] bg-[#151515]">
                <span className="font-mono text-xs tracking-wider uppercase text-[#F4F1EB]">
                  THE ENGINEERING SOLUTION
                </span>
                <p className="text-sm text-[#CCCCCC] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Technology Tags & Action Links */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-[#262626]">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 border border-[#262626] bg-[#151515] font-mono text-[10px] tracking-wider uppercase text-[#929292]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#F4F1EB] text-[#0A0A0A] font-mono text-xs tracking-wider uppercase font-medium hover:bg-[#CCCCCC] transition-colors"
                  >
                    <span>LAUNCH SYSTEM</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-[#262626] bg-[#151515] text-[#F4F1EB] font-mono text-xs tracking-wider uppercase hover:border-[#CCCCCC] transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>SOURCE REPO</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
