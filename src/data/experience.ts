export interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  title: string;
  company: string;
  roleType: string;
  description: string;
  deliverables: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: '1',
    year: '2026',
    period: 'PRESENT',
    title: 'Creative Web Developer',
    company: 'Independent Client Commissions',
    roleType: 'FREELANCE / CONSULTING',
    description: 'Directing the architecture and creative frontend implementation for startups and design studios. Delivering high-impact web presences, kinetic interaction models, and performance-tuned web applications.',
    deliverables: [
      'Engineered bespoke, responsive marketing engines achieving 99+ Lighthouse performance scores',
      'Constructed fluid interactive canvasing and spring-based motion systems with Framer Motion and Lenis',
      'Spearheaded transition from legacy CSS patterns to clean modular design systems with Tailwind CSS v4'
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: '2',
    year: '2025',
    period: '2025 — 2026',
    title: 'Frontend Developer',
    company: 'Tech Innovations',
    roleType: 'CONTRACT & PRODUCT DEV',
    description: 'Collaborated directly with engineering and design teams to build scalable user interfaces, streamline component libraries, and optimize client-side data rendering across varied viewports.',
    deliverables: [
      'Developed reusable UI components for data-dense recruitment and analytical dashboards',
      'Refactored legacy forms and tables into asynchronous state machines with optimistic visual updates',
      'Enhanced accessibility compliance across all major product flows to conform to WCAG 2.1 AA'
    ],
    technologies: ['React', 'JavaScript (ESNext)', 'Tailwind CSS', 'REST APIs', 'Git']
  },
  {
    id: '3',
    year: '2024',
    period: '2024 — 2025',
    title: 'Frontend Engineer & Student Researcher',
    company: 'Applied Academic Projects & Self-Initiated Labs',
    roleType: 'FOUNDATIONAL ENGINEERING',
    description: 'Immersed in deep frontend computer science fundamentals, data structures, full-stack microservices, and design systems. Built full-stack proof-of-concepts connecting Flask and Python NLP models to modern React clients.',
    deliverables: [
      'Authored the ResumeBuddy semantic parsing engine and the Jobtidal campus recruitment platform',
      'Mastered algorithmic layout generation, CSS positioning, and responsive media constraints',
      'Researched interaction design principles and micro-animation psychology for human-centered web'
    ],
    technologies: ['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML5 & CSS3']
  }
];
