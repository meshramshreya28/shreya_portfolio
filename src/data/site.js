// Everything you may want to edit lives in this file.

export const site = {
  name: 'Shreya Meshram',
  role: 'UI/UX Tech Lead',
  company: 'Bizleap',
  companyUrl: 'https://bizleap.in',
  email: 'meshramshreya21@gmail.com',
  github: 'https://github.com/meshramshreya28',
  // Leave these empty to hide the link. Example: 'https://www.linkedin.com/in/your-name'
  linkedin: '',
  resume: '',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
];

// How many websites you have made. Shown large above your skills.
export const websites = '14+';

export const skills = [
  {
    name: 'Design',
    line: 'Interfaces that feel obvious the first time you use them.',
    items: ['UI/UX design', 'Designing in code', 'Responsive layouts', 'Team leadership'],
  },
  {
    name: 'Code',
    line: 'Frontend that matches the design and stays fast.',
    items: ['JavaScript', 'React and Next.js', 'Tailwind CSS', 'GSAP and Lenis', 'API integration'],
  },
  {
    name: 'Search',
    line: 'Pages that people can actually find.',
    items: ['Technical SEO', 'On-page SEO', 'Local SEO', 'Google Business Profile'],
  },
];

// Short facts about you, shown in the "Who is Shreya Meshram?" section. Keep them true and simple.
export const answers = [
  {
    question: 'Who is Shreya Meshram?',
    answer:
      'Shreya Meshram is a UI/UX designer and frontend developer from Nagpur, Maharashtra. She is the UI/UX Tech Lead at Bizleap, a digital marketing and technology agency in the same city, and a final-year B.Tech student at G.H. Raisoni, Amravati.',
  },
  {
    question: 'What does she do?',
    answer:
      'She designs websites and apps, builds them with React, Next.js, Tailwind CSS and GSAP, and takes care of the SEO that helps people find them.',
  },
  {
    question: 'How did she start?',
    answer: 'With a six-month web development internship at Bizleap. She now leads design and frontend work there.',
  },
  {
    question: 'What has she worked on?',
    answer: 'More than 14 websites, including Watch Inc, ICW by SUKO and FORM6, and client websites like Rajwadi Rajputi Poshak, ASMA and Aiveeno.',
  },
];

export const journey = [
  {
    title: 'Web Development Intern',
    place: 'Bizleap',
    when: 'Six months',
    text: 'Where I started. I built responsive websites for real clients and learned how a project moves from a first idea to launch day.',
  },
  {
    title: 'UI/UX Tech Lead',
    place: 'Bizleap',
    when: 'Now',
    text: 'I lead design and frontend at Bizleap. I have built 14+ websites, including Watch Inc, ICW by SUKO and FORM6, and client sites that rank, like ASMA in the top 3 for stock market classes in Nagpur.',
  },
  {
    title: 'B.Tech, final year',
    place: 'G.H. Raisoni, Amravati',
    when: 'Graduating 2027',
    text: 'Finishing my engineering degree alongside my work at Bizleap.',
  },
];

// To show a real project: put a screenshot in /public/work and set `image`,
// or put a video in /public/videos and set `video`.
// Your main projects, in the order they appear on the home page.
// `back` is the close-up behind, `window` is the whole picture in the small window, `image` is the screenshot.
// `focus` is the part of the close-up that stays in view on phones.
export const projects = [
  {
    id: 'watch-inc',
    title: 'Watch Inc',
    kind: 'Launch website for natural stone watches',
    role: 'Design and frontend',
    image: '/work/watch-inc.webp',
    back: '/work/watch-inc-back.webp',
    window: '/work/watch-inc-window.webp',
    focus: '74% 50%',
    imageAlt: 'Watch Inc website with the Wildfire sunstone watch in front of a canyon at dusk',
    text: 'Six limited watches, each with a dial cut from a different natural stone.',
    challenge: 'Give each of the six stones its own mood, and still make it feel like one brand.',
    solution: 'One showcase where every watch has its own scene, with a page for each watch, a stone picker and a waitlist. The whole site is static, so there is no server to slow it down.',
    tech: ['Next.js', 'Tailwind CSS', 'GSAP', 'Lenis'],
    liveUrl: 'https://watch-inc.vercel.app',
  },
  {
    id: 'suko',
    title: 'ICW by SUKO',
    kind: 'Online store for women\'s workwear',
    role: 'Design, frontend and backend',
    image: '/work/suko.webp',
    back: '/work/suko-back.webp',
    window: '/work/suko-window.webp',
    focus: '72% 50%',
    imageAlt: 'ICW by SUKO online store with a model in a dark tailored blazer',
    text: 'Tailored suits, blazers and trousers for women leaders in India, sold directly online.',
    challenge: 'Make online shopping feel like a personal boutique, and keep it simple for the team to run.',
    solution: 'Shopping by moment, personal styling, a wishlist and a UPI checkout for customers. For the team, one admin panel for products, stock, coupons and orders.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'Express', 'PostgreSQL'],
    liveUrl: 'https://www.indiancorporatewear.com',
  },
  {
    id: 'form6',
    title: 'FORM6',
    kind: 'Online store for premium nutrition',
    role: 'Design, frontend and backend',
    image: '/work/form6.webp',
    back: '/work/form6-back.webp',
    window: '/work/form6-window.webp',
    focus: '66% 50%',
    imageAlt: 'FORM6 online store with a black CORE box and a white PRIME box on dark stone',
    text: 'Two supplement ranges: CORE for heavy training and PRIME for every day.',
    challenge: 'Help people pick the right range without reading a wall of science.',
    solution: 'Two clear choices on the first screen, and a page for each of the four health goals for anyone who is unsure.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'Express', 'PostgreSQL'],
    liveUrl: 'https://form-6-new.vercel.app',
  },
];

// Client websites, shown in the row on the Work page. A click opens the live site.
export const clientWork = [
  { id: 'aiveeno', focus: '24% 50%', title: 'Aiveeno', kind: 'AI transformation and cloud consultancy', image: '/work/aiveeno.webp', liveUrl: 'https://aiveeno.vercel.app' },
  { id: 'asma', focus: '74% 50%', title: 'ASMA', kind: 'Stock market training academy', image: '/work/asma.webp', liveUrl: 'https://asma-rho.vercel.app' },
  { id: 'rajwadi', focus: '76% 50%', title: 'Rajwadi Rajputi Poshak', kind: 'Bridal and festive Rajputi wear, Nagpur', image: '/work/rajwadi.webp', liveUrl: 'https://www.rajwadirajputiposhak.com' },
  { id: 'binous', focus: '72% 50%', title: 'Binous Academy', kind: 'Electronics and PCB design programmes', image: '/work/binous.webp', liveUrl: 'https://www.binouslab.com' },
  { id: 'arvind', focus: '60% 50%', title: 'Arvind Pharmaceuticals', kind: 'Medicine sourcing and export', image: '/work/arvind.webp', liveUrl: 'https://www.arvindpharmaceuticals.com' },
];

// Earlier projects, shown as a short list at the end of the Work page.
export const moreProjects = [
  {
    id: 'jobtidal',
    title: 'Jobtidal',
    kind: 'Campus placement platform',
    role: 'Frontend developer and UI architect',
    text: 'A placement management system for colleges, covering applicant tracking and interview scheduling.',
    challenge: 'Show many applicant stages to different hiring teams without confusion.',
    solution: 'One clear status flow, with search and filters that respond straight away.',
    tech: ['JavaScript', 'React', 'REST APIs', 'MySQL'],
    liveUrl: '',
  },
  {
    id: 'resumebuddy',
    title: 'ResumeBuddy',
    kind: 'AI resume analyser',
    role: 'Full stack developer',
    text: 'Checks a resume the way applicant tracking systems do, then suggests what to improve.',
    challenge: 'Resumes come in every possible layout, and many PDFs are messy.',
    solution: 'A step-by-step parser that finds the structure first and scores the content after.',
    tech: ['Python', 'Flask', 'NLP', 'Tailwind CSS'],
    liveUrl: '',
  },
  {
    id: 'wealthora',
    title: 'Wealthora',
    kind: 'Financial planning interface',
    role: 'Frontend developer',
    text: 'A wealth planning tool where people drag a timeline and see their future returns change live.',
    challenge: 'Update the charts instantly while someone drags a slider.',
    solution: 'Heavy calculations run apart from the interface, so dragging stays smooth.',
    tech: ['React', 'Next.js', 'Tailwind CSS'],
    liveUrl: '',
  },
];