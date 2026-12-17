'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ChevronRight, Terminal } from 'lucide-react';

interface CapabilityGroup {
  id: string;
  category: string;
  subtitle: string;
  items: {
    name: string;
    level: string;
    description: string;
    provenIn: string;
  }[];
}

const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'frontend',
    category: '01 // FRONTEND ARCHITECTURE',
    subtitle: 'Modern component systems, state lifecycles & client performance',
    items: [
      {
        name: 'NEXT.JS',
        level: 'CORE FRAMEWORK',
        description: 'App Router architecture, Server Components, dynamic streaming, and Turbopack optimization.',
        provenIn: 'Portfolio v4, MachinaFusion, Wealthora'
      },
      {
        name: 'REACT 19',
        level: 'FOUNDATION',
        description: 'Concurrent rendering, custom hooks, transition management, and declarative state orchestration.',
        provenIn: 'Jobtidal, Wealthora, Client Projects'
      },
      {
        name: 'TYPESCRIPT',
        level: 'STATIC TYPING',
        description: 'Strict type contracts, generative generics, and modular design patterns ensuring production safety.',
        provenIn: 'Portfolio, Scaled Production Apps'
      },
      {
        name: 'JAVASCRIPT [ESNEXT]',
        level: 'CORE LANGUAGE',
        description: 'Asynchronous event loops, DOM performance tuning, and deep functional programming paradigms.',
        provenIn: 'Core Engine Development, All Projects'
      }
    ]
  },
  {
    id: 'motion',
    category: '02 // INTERACTION & MOTION DESIGN',
    subtitle: 'Tactile spring dynamics, frame rate consistency & creative web',
    items: [
      {
        name: 'FRAMER MOTION',
        level: 'MOTION ENGINE',
        description: 'Spring physics, layout animations, scroll-driven gestures, and page exit transitions.',
        provenIn: 'Portfolio v4, MachinaFusion Lab'
      },
      {
        name: 'LENIS SCROLL',
        level: 'SCROLL INERTIA',
        description: 'Normalized cross-platform smooth scrolling, anchor synchronisation, and scroll progress tracking.',
        provenIn: 'Portfolio Experience Architecture'
      },
      {
        name: 'HTML5 CANVAS & WEBGL',
        level: 'PROCEDURAL GRAPHICS',
        description: 'Hardware-accelerated mathematical wave meshes, procedural curves, and particle physics.',
        provenIn: 'Creative Lab & Interactive Experiments'
      },
      {
        name: 'TAILWIND CSS v4',
        level: 'DESIGN SYSTEM',
        description: 'Clean token architecture, fluid clamp typography, and zero-runtime CSS optimization.',
        provenIn: 'Wealthora, Portfolio v4'
      }
    ]
  },
  {
    id: 'backend',
    category: '03 // BACKEND & SYSTEM INTEGRATION',
    subtitle: 'Microservice APIs, natural language pipelines & relational models',
    items: [
      {
        name: 'PYTHON',
        level: 'LANGUAGE & LOGIC',
        description: 'Algorithmic text extraction, tokenization routines, and structured data serialization.',
        provenIn: 'ResumeBuddy NLP Parser'
      },
      {
        name: 'FLASK',
        level: 'API MICROSERVICE',
        description: 'Lightweight RESTful endpoints, asynchronous worker handling, and CORS-enabled integration.',
        provenIn: 'ResumeBuddy Backend Service'
      },
      {
        name: 'MYSQL',
        level: 'RELATIONAL DATA',
        description: 'Structured schema design, foreign key integrity, indexing, and transactional queries.',
        provenIn: 'Jobtidal Recruitment DB'
      },
      {
        name: 'REST APIS & JSON',
        level: 'DATA INTERFACE',
        description: 'Asynchronous fetch pipelines, optimistic cache invalidation, and structured error boundaries.',
        provenIn: 'All Integrated Applications'
      }
    ]
  }
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState<string>('frontend');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const currentGroup = capabilityGroups.find((g) => g.id === activeGroup) || capabilityGroups[0];

  return (
    <section
      id="skills"
      className="w-full py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 bg-[#0A0A0A] text-[#F4F1EB] relative select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#262626] pb-8">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#929292] block mb-3">
              04 // TECHNICAL SPECIFICATION
            </span>
            <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#F4F1EB]">
              CAPABILITIES
            </h2>
            <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] italic font-normal block mt-2">
              production-tested frameworks, engineering disciplines & standards
            </span>
          </div>

          {/* Group Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
            {capabilityGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`px-3 py-1.5 rounded-[2px] border transition-colors ${
                  activeGroup === group.id
                    ? 'border-[#F4F1EB] bg-[#F4F1EB] text-[#0A0A0A] font-medium'
                    : 'border-[#262626] bg-[#151515] text-[#929292] hover:border-[#CCCCCC] hover:text-[#F4F1EB]'
                }`}
              >
                {group.category.split('// ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* 12-Column Architectural Capability Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Category Narrative */}
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
            <div className="p-6 border border-[#262626] bg-[#151515] flex flex-col gap-4">
              <span className="font-mono text-xs tracking-widest uppercase text-[#F4F1EB] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#CCCCCC]" />
                <span>{currentGroup.category}</span>
              </span>

              <p className="text-sm leading-relaxed text-[#CCCCCC] font-sans">
                {currentGroup.subtitle}
              </p>

              <div className="pt-4 border-t border-[#262626] font-mono text-[11px] text-[#929292] uppercase flex items-center justify-between">
                <span>BENCHMARK: 99+ PERFORMANCE</span>
                <span className="text-[#F4F1EB] font-medium">60FPS TARGET</span>
              </div>
            </div>

            {/* Core Standards Callout */}
            <div className="p-6 border border-[#262626] bg-[#151515] font-mono text-xs tracking-wider uppercase flex flex-col gap-3">
              <span className="text-[#929292] text-[10px]">ENGINEERING PRINCIPLES //</span>
              <div className="flex items-center gap-2 text-[#F4F1EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB]" />
                <span>SEMANTIC HTML5 & ACCESSIBILITY</span>
              </div>
              <div className="flex items-center gap-2 text-[#F4F1EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB]" />
                <span>ZERO CUMULATIVE LAYOUT SHIFT</span>
              </div>
              <div className="flex items-center gap-2 text-[#F4F1EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB]" />
                <span>DEVICE & RESOLUTION AGNOSTIC</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Capabilities List */}
          <div className="col-span-1 lg:col-span-8 flex flex-col border-t border-[#262626]">
            {currentGroup.items.map((item, idx) => (
              <div
                key={item.name}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                className="group relative border-b border-[#262626] py-6 sm:py-8 px-4 sm:px-6 transition-colors duration-200 hover:bg-[#151515] flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#929292] w-6">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-[-0.03em] text-[#F4F1EB] group-hover:text-[#F4F1EB] transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <span className="font-mono text-[10px] tracking-widest uppercase text-[#929292] px-2 py-0.5 border border-[#262626] bg-[#0A0A0A] w-fit">
                    {item.level}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pl-10 pt-1">
                  <p className="sm:col-span-8 text-sm sm:text-base text-[#CCCCCC] font-sans font-normal leading-relaxed">
                    {item.description}
                  </p>
                  <div className="sm:col-span-4 font-mono text-[11px] text-[#929292] tracking-wider uppercase flex items-end sm:justify-end">
                    <span>PROVEN IN // {item.provenIn}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
