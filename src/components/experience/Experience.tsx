'use client';

import { useRef } from 'react';
import { experienceData } from '@/data/experience';
import { Calendar, Briefcase, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 relative bg-[#151515] text-[#F4F1EB] select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#262626] pb-8">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#929292] block mb-3">
              05 // CAREER TIMELINE & DELIVERABLES
            </span>
            <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#F4F1EB]">
              CHRONOLOGY
            </h2>
            <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] italic font-normal block mt-2">
              continuous engineering depth, milestones & production impact
            </span>
          </div>

          <p className="font-mono text-xs tracking-widest text-[#929292] uppercase max-w-xs text-left md:text-right">
            [ 2024 — 2026 TIMELINE ]
          </p>
        </div>

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Sticky Left Column */}
          <div className="col-span-1 lg:col-span-4 relative">
            <div className="lg:sticky lg:top-36 flex flex-col gap-6 p-6 border border-[#262626] bg-[#0A0A0A]">
              <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#929292] uppercase">
                <Briefcase className="w-4 h-4 text-[#F4F1EB]" />
                <span>EXPERIENCE INDEX</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-[-0.03em] text-[#F4F1EB]">
                MILESTONES & ROLES
              </h3>

              <p className="text-sm leading-relaxed text-[#CCCCCC] font-sans">
                Each career milestone reflects practical, shipped user interfaces, advancing architectural complexity, and a dedicated focus on frontend performance and typographic craft.
              </p>

              <div className="pt-4 border-t border-[#262626] flex items-center justify-between font-mono text-[11px] text-[#929292] uppercase">
                <span>STATUS: AVAILABLE</span>
                <span className="text-[#F4F1EB]">REMOTE WORLDWIDE</span>
              </div>
            </div>
          </div>

          {/* Scrolling Content Column */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-12">
            {experienceData.map((item, index) => (
              <div
                key={item.id}
                className="p-6 sm:p-10 border border-[#262626] bg-[#0A0A0A] flex flex-col gap-6 transition-colors duration-200 hover:border-[#CCCCCC]/50"
              >
                {/* Milestone Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262626] pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] tracking-widest uppercase text-[#929292]">
                      {item.roleType}
                    </span>
                    <h4 className="font-display text-2xl sm:text-3xl uppercase tracking-[-0.02em] text-[#F4F1EB]">
                      {item.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase px-3 py-1 border border-[#262626] bg-[#151515] text-[#CCCCCC] w-fit">
                    <Calendar className="w-3.5 h-3.5 text-[#929292]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Company & Narrative */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#CCCCCC]">
                    ORGANIZATION // <span className="text-[#F4F1EB] font-medium">{item.company}</span>
                  </span>
                  <p className="text-base text-[#CCCCCC] font-sans leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {/* Shipped Deliverables */}
                <div className="flex flex-col gap-3 pt-3 border-t border-[#262626]">
                  <span className="font-mono text-[10px] tracking-widest text-[#929292] uppercase">
                    KEY DELIVERABLES & IMPACT:
                  </span>
                  <div className="flex flex-col gap-2.5">
                    {item.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-sm text-[#CCCCCC]">
                        <span className="font-mono text-[10px] text-[#929292] pt-0.5">
                          0{dIdx + 1}.
                        </span>
                        <p className="leading-relaxed font-sans">{del}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies Applied */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-[#262626] bg-[#151515] font-mono text-[10px] tracking-wider uppercase text-[#929292]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
