export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  tech: string[];
  year: string;
  category: string;
  metrics: string;
  architecture: string;
  videoSrc: string;
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  challenge: string;
  solution: string;
}

export const projects: Project[] = [
  {
    id: 'jobtidal',
    number: '01',
    title: 'JOBTIDAL',
    subtitle: 'Placement Management Platform',
    description: 'An enterprise campus recruitment management system engineered with asynchronous applicant tracking, structured data validation, and streamlined interview scheduling pipelines.',
    role: 'Frontend Developer & UI Architect',
    tech: ['JavaScript', 'React', 'REST APIs', 'MySQL', 'Tailwind CSS'],
    year: '2026',
    category: 'PRODUCTION APPLICATION',
    metrics: '85% faster placement turnaround · 12,000+ candidates supported',
    architecture: 'Modular component architecture with optimized state pipelines and sub-100ms UI response times.',
    videoSrc: '/videos/1.mp4',
    liveUrl: 'https://jobtidal.com',
    githubUrl: 'https://github.com',
    highlights: [
      'Engineered complex candidate workflow pipelines with real-time status transitions',
      'Implemented debounced search and filtering capable of indexing 10,000+ records client-side',
      'Designed a responsive editorial admin interface adhering to strict accessibility guidelines'
    ],
    challenge: 'Handling multi-tiered applicant evaluation states across diverse hiring teams without UI latency or state drift.',
    solution: 'Built a decoupled state machine architecture and optimistic UI updates for instant interaction feedback.'
  },
  {
    id: 'resumebuddy',
    number: '02',
    title: 'RESUMEBUDDY',
    subtitle: 'AI Semantic Resume Analyzer',
    description: 'An intelligent semantic analysis engine breaking down complex curriculum vitae against modern applicant tracking system (ATS) algorithms to provide syntactic keyword density scoring and actionable suggestions.',
    role: 'Full Stack Developer',
    tech: ['Python', 'Flask', 'Natural Language Processing', 'ATS Algorithms', 'Tailwind CSS'],
    year: '2026',
    category: 'INTELLIGENT SYSTEM',
    metrics: '94.2% ATS parsing accuracy · <1.2s average inference latency',
    architecture: 'Microservice backend pairing Flask with Python NLP tokenizers, fed to an asynchronous React client.',
    videoSrc: '/videos/2.mp4',
    liveUrl: 'https://resumebuddy.dev',
    githubUrl: 'https://github.com',
    highlights: [
      'Developed tokenized term extraction pipelines mapping skill clusters against current job market vectors',
      'Constructed a visual heat-map interface highlighting missing industry qualifications',
      'Optimized document parsing throughput with non-blocking worker pools'
    ],
    challenge: 'Accurately parsing unstructured PDFs and formatting inconsistencies across diverse resume layouts.',
    solution: 'Designed a multi-stage regex and semantic tokenization parser that extracts structured hierarchies before scoring.'
  },
  {
    id: 'wealthora',
    number: '03',
    title: 'WEALTHORA',
    subtitle: 'Financial Advisory & Asset Intelligence',
    description: 'A quantitative wealth advisory and financial planning interface crafted with high numerical precision, dynamic yield projections, and tactile forecasting modules.',
    role: 'Frontend Developer',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Interactive Visualization', 'TypeScript'],
    year: '2026',
    category: 'FINANCIAL ADVISORY',
    metrics: '99.8% visual layout stability · 60fps interaction physics',
    architecture: 'Client-side simulation engine rendering complex compound interest curves with hardware-accelerated Canvas & SVG.',
    videoSrc: '/videos/3.mp4',
    liveUrl: 'https://wealthora.finance',
    githubUrl: 'https://github.com',
    highlights: [
      'Constructed interactive financial timeline scrubbers with instantaneous compound return calculation',
      'Engineered high-contrast financial data tables with column reordering and sorting',
      'Implemented mathematical validation models preventing floating-point precision display discrepancies'
    ],
    challenge: 'Delivering real-time graphical feedback during rapid slider scrubbing without frame drops.',
    solution: 'Leveraged WebGL and requestAnimationFrame loops to isolate expensive calculation passes from DOM paint.'
  },
  {
    id: 'machinafusion',
    number: '04',
    title: 'MACHINAFUSION',
    subtitle: 'Conceptual Creative AI Platform',
    description: 'An avant-garde experimental web canvas testing the frontiers of fluid procedural motion, kinetic layout distortions, and bespoke dark-mode interface physics.',
    role: 'Creative Web Developer',
    tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'WebGL Canvas', 'TypeScript'],
    year: '2026',
    category: 'CREATIVE DEVELOPMENT',
    metrics: '60fps render loop · sub-20ms interaction latency',
    architecture: 'Custom physics spring loops coupled with normalized Lenis smooth scroll and kinetic typographic shaders.',
    videoSrc: '/videos/5.mp4',
    liveUrl: 'https://machinafusion.ai',
    githubUrl: 'https://github.com',
    highlights: [
      'Crafted custom WebGL noise distortion shaders mapped to scroll velocity',
      'Developed variable font weight interpolation linked to viewport cursor distance',
      'Built an editorial layout system that gracefully adapts to extreme aspect ratios'
    ],
    challenge: 'Maintaining 60fps GPU acceleration across heterogeneous hardware without battery drain.',
    solution: 'Implemented dynamic performance throttling and viewport intersection culling for all active motion hooks.'
  }
];
