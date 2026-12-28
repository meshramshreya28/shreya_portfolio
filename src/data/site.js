// Everything you may want to edit lives in this file.

export const site = {
  name: 'Shreya Meshram',
  role: 'UI/UX Tech Lead',
  company: 'Bizleap',
  companyUrl: 'https://bizleap.in',
  companyLinkedin: 'https://www.linkedin.com/company/bizleapinc',
  email: 'meshramshreya28@gmail.com',
  // WhatsApp number for the contact form, with the country code and no + or spaces
  whatsapp: '919284631329',
  github: 'https://github.com/meshramshreya28',
  // Leave these empty to hide the link. Example: 'https://www.linkedin.com/in/your-name'
  linkedin: 'https://www.linkedin.com/in/shreya-meshram28',
  resume: '',
  // Other public pages about you, for Google only (not shown on the site). They help Google
  // see that all these profiles are the same person. Add any you have, one address each, e.g.
  // 'https://www.behance.net/your-name', 'https://dribbble.com/your-name', your team page on bizleap.in.
  profiles: [],
  // Google Search Console: only if you verify with the "HTML tag" method, paste the code from
  // content="..." here. Leave it empty if you verify the whole domain with a DNS record (better).
  googleVerification: '',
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

// Client logos in the Proof strip. White files in /public/logos. `h` is the logo height
// (wide wordmarks lower, round badges taller) so they all look the same size.
export const clients = [
  { name: 'Bizleap', logo: '/logos/bizleap.webp', w: 769, h: 0.62, url: 'https://bizleap.in' },
  { name: 'Watch Inc', url: 'https://watch-inc.vercel.app' },
  { name: 'ICW by SUKO', logo: '/logos/icw.webp', w: 240, h: 1.25, url: 'https://www.indiancorporatewear.com' },
  { name: 'ASMA, Advait Stock Market Academy', logo: '/logos/asma.webp', w: 131, h: 1.8, url: 'https://asma-rho.vercel.app' },
  // FORM6 link hidden: the live site shows "Logged in as Administrator" to every visitor. Put the url back once fixed.
  { name: 'FORM6', logo: '/logos/form6.webp', w: 560, h: 0.82 },
  { name: 'Rajwadi Rajputi Poshak', logo: '/logos/rajwadi.webp', w: 146, h: 1.8 },
  { name: 'Aiveeno', logo: '/logos/aiveeno.webp', w: 789, h: 0.62, url: 'https://aiveeno.vercel.app' },
  { name: 'Arvind Pharmaceuticals', logo: '/logos/arvind.webp', w: 385, h: 1.05 },
  { name: 'Binous Academy', logo: '/logos/binous.webp', w: 571, h: 0.85 },
  { name: 'Danatech Machine Tools', logo: '/logos/danatech.webp', w: 1309, h: 0.6 },
  // Zenith: the mark is only an icon, so the name is set in type next to it.
  { name: 'Zenith Universal LLP', logo: '/logos/zenith.webp', w: 191, h: 1.3, word: 'Zenith' },
  { name: 'Rachana Physiotherapy Clinic', logo: '/logos/rachana.webp', w: 144, h: 1.6 },
  { name: 'Aadi Aarambh', logo: '/logos/aadi.webp', w: 160, h: 1.8 },
  // A-AI has no logo file: its logo is the name in italic serif type, so it is set in type here.
  { name: 'A-AI', serif: true },
];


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
      'Shreya Meshram is a UI/UX designer and frontend developer from Nagpur, Maharashtra. She is the UI/UX Tech Lead at Bizleap, a digital marketing and technology agency in the same city, and a final-year B.Tech student at G.H. Raisoni University, Amravati.',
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
    when: 'Jun – Dec 2026',
    result: 'Real client websites, from first idea to launch day',
    text: 'Where I started. I built responsive websites for real clients and learned how a project moves from a first idea to launch day.',
  },
  {
    title: 'UI/UX Tech Lead',
    place: 'Bizleap',
    when: 'Since Dec 2026',
    result: '14+ websites built · ASMA in the top 3 on Google',
    text: 'I lead design and frontend at Bizleap. I have built 14+ websites, including Watch Inc, ICW by SUKO and FORM6, and client sites that rank, like ASMA in the top 3 for stock market classes in Nagpur.',
  },
  {
    title: 'B.Tech, final year',
    place: 'G.H. Raisoni University, Amravati',
    when: 'Graduating 2027',
    result: 'Engineering degree, alongside full-time work',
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
    // Hidden until the live site stops showing "Logged in as Administrator" to visitors:
    // liveUrl: 'https://form-6-new.vercel.app',
  },
];

// Client websites, shown in the row on the Work page. A click opens the live site.
export const clientWork = [
  { id: 'aiveeno', focus: '24% 50%', title: 'Aiveeno', kind: 'AI transformation and cloud consultancy', image: '/work/aiveeno-photo.webp', liveUrl: 'https://aiveeno.vercel.app' },
  { id: 'asma', focus: '74% 50%', title: 'ASMA', kind: 'Stock market training academy', image: '/work/asma-photo.webp', liveUrl: 'https://asma-rho.vercel.app' },
  { id: 'rajwadi', focus: '76% 50%', title: 'Rajwadi Rajputi Poshak', kind: 'Bridal and festive Rajputi wear, Nagpur', image: '/work/rajwadi-photo.webp', liveUrl: 'https://www.rajwadirajputiposhak.com' },
  { id: 'binous', focus: '72% 50%', title: 'Binous Academy', kind: 'Electronics and PCB design programmes', image: '/work/binous.webp', liveUrl: 'https://www.binouslab.com' },
  { id: 'arvind', focus: '60% 50%', title: 'Arvind Pharmaceuticals', kind: 'Medicine sourcing and export', image: '/work/arvind.webp', liveUrl: 'https://www.arvindpharmaceuticals.com' },
];