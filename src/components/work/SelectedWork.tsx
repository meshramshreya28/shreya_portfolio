'use client';

import { useState } from 'react';
import { projects, Project } from '@/data/projects';
import ProjectShowcase from './ProjectShowcase';
import ProjectModal from './ProjectModal';

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const categories = ['ALL', 'PRODUCTION', 'INTELLIGENT', 'CREATIVE DEV'];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'PRODUCTION') return project.category.includes('PRODUCTION') || project.category.includes('FINANCIAL');
    if (activeFilter === 'INTELLIGENT') return project.category.includes('INTELLIGENT');
    if (activeFilter === 'CREATIVE DEV') return project.category.includes('CREATIVE');
    return true;
  });

  return (
    <section
      id="work"
      className="w-full py-28 sm:py-36 md:py-48 bg-[#0A0A0A] text-[#F4F1EB] relative select-none"
    >
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 md:px-12 mb-16 sm:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-[#262626] pb-8">
        <div>
          <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#929292] block mb-3">
            02 // PORTFOLIO ARCHIVE
          </span>
          <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#F4F1EB]">
            SELECTED WORK
          </h2>
          <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] italic font-normal block mt-2">
            curated production systems & interface experiments
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1.5 rounded-[2px] border transition-colors ${
                activeFilter === cat
                  ? 'border-[#F4F1EB] bg-[#F4F1EB] text-[#0A0A0A] font-medium'
                  : 'border-[#262626] bg-[#151515] text-[#929292] hover:border-[#CCCCCC] hover:text-[#F4F1EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Showcase Stream */}
      <div className="flex flex-col">
        {filteredProjects.map((project, index) => (
          <ProjectShowcase
            key={project.id}
            project={project}
            index={index}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
