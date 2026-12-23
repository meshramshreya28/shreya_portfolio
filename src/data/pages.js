// The words on the About, Work, Services and Blog pages.

export const aboutPage = {
  title: 'About: UI/UX Tech Lead at Bizleap',
  description: 'Shreya Meshram is the UI/UX Tech Lead at Bizleap. Read how she works across design, frontend and SEO, and how she went from intern to Tech Lead.',
  lead: 'I am the UI/UX Tech Lead at Bizleap, a digital marketing and technology agency in Nagpur. I design websites, build the frontend and plan how people will find them.',
  intro: 'One person who carries your idea from the first sketch to the first visitor. I design in code, build fast websites and make sure people can find them on Google.',
  facts: [
    ['Role', 'UI/UX Tech Lead, Bizleap'],
    ['Based in', 'Nagpur, Maharashtra'],
    ['Studying', 'B.Tech, G.H. Raisoni College, Amravati (2027)'],
    ['Built', '14+ websites'],
    ['Off screen', 'Art and craft, drawing and dance'],
  ],
  // How I work, in four short steps
  steps: [
    { title: 'Collect', text: 'I gather references and pick out the sections and details I love, from sites that do one thing really well.' },
    { title: 'Imagine', text: 'I mix them with my own ideas and sketch the whole design in my head, so it already has a clear shape before I write a line.' },
    { title: 'Build', text: 'I design straight in code, so I see the real thing in the browser from day one, with real speed and real motion.' },
    { title: 'Get found', text: 'Clean structure, fast pages and the right words, so the site does not just look good, it shows up on Google.' },
  ],
  why: 'A design can look perfect in a picture and still fail once it is built. A fast site can still be invisible on Google. Doing design, code and search together means nothing gets lost between them.',
  tools: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis', 'JavaScript', 'Express', 'PostgreSQL', 'Google Search Console', 'PageSpeed Insights', 'Vercel', 'Hostinger', 'Antigravity'],

};

export const workPage = {
  title: 'Work: UI/UX and frontend projects',
  description: 'Websites by Shreya Meshram: Watch Inc, a launch site for natural stone watches, ICW by SUKO, a workwear store for women, FORM6, a premium nutrition store, and client websites for Aiveeno, ASMA, Rajwadi Rajputi Poshak, Binous Academy and Arvind Pharmaceuticals.',
  lead: 'Websites I have designed and built. The first three come with the full story.',
  // The section under the projects: what every website gets for search
  search: [
    { title: 'Fast on every phone', text: 'Light pages, sized images and lazy loading, so the site opens quickly on mobile data and scores well on Core Web Vitals.' },
    { title: 'Clean structure', text: 'One clear heading per page, proper page titles and descriptions, and simple web addresses that people and Google can read.' },
    { title: 'Rich results ready', text: 'Structured data for the business, products and articles, so Google understands each page and can show it with more detail.' },
    { title: 'Indexed from day one', text: 'A sitemap, a robots file and Search Console set up at launch, so new pages are found and checked straight away.' },
    { title: 'Local search', text: 'Google Business Profile, local keywords and location pages for businesses that serve their own city. ASMA (Advait Stock Market Academy) now shows in the top 3 on Google for "stock market classes in Nagpur".' },
  ],
};

export const servicesPage = {
  title: 'UI/UX, Next.js & SEO Services in Nagpur',
  description: 'UI/UX design, Next.js and React frontend, SEO and website revamps by Shreya Meshram, Nagpur. One person from the first idea to a site people find.',
  lead: 'UI/UX design, Next.js websites and SEO in Nagpur, by Shreya Meshram.',
  services: [
    {
      id: 'ui-ux-design',
      name: 'UI/UX design',
      text: 'I plan how your website should work, then design every screen in the browser. A new visitor should know what to do without being told.',
      items: ['User flows and page structure', 'Phone and desktop screens', 'A clickable version before the build', 'A small design system'],
      example: { label: 'Watch Inc', href: '/work/watch-inc' },
      photo: '/work/watch-inc-hero.webp',
      focus: '50% 50%',
      image: '/services/watch-inc-poster.webp',
      video: '/services/watch-inc.mp4',
    },
    {
      id: 'frontend-development',
      name: 'Frontend development',
      text: 'I turn the design into a real website with Next.js and React. It matches the design to the pixel, works on every screen and opens fast.',
      items: ['Responsive pages', 'Smooth scroll and motion', 'Connection to your APIs', 'Speed and accessibility checks'],
      example: { label: 'FORM6', href: '/work/form6' },
      photo: '/work/form6-hero.webp',
      focus: '70% 60%',
      shade: 0.42,
      image: '/services/form6-poster.webp',
      video: '/services/form6.mp4',
    },
    {
      id: 'seo',
      name: 'SEO',
      text: 'I make sure Google can read your site and knows who it is for. Clean pages and clear words first, no tricks.',
      items: ['Technical SEO and structured data', 'Titles, headings and content', 'Local SEO and Google Business Profile', 'Search Console setup'],
      example: { label: 'ASMA, top 3 on Google in Nagpur', href: '/work' },
      photo: '/work/asma-photo.webp',
      focus: '60% 50%',
      image: '/services/asma-poster.webp',
      video: '/services/asma.mp4',
    },
    {
      id: 'website-revamp',
      name: 'Website revamps',
      text: 'Your site works, but it looks old, feels slow or nobody finds it. I rebuild it without losing what already ranks on Google.',
      items: ['A review of what to keep and what to fix', 'New design and faster code', 'Old links moved safely', 'Search rankings protected'],
      example: { label: 'ICW by SUKO', href: '/work/suko' },
      photo: '/work/suko-hero.webp',
      focus: '50% 18%',
    },
  ],
  steps: [
    { title: 'Talk', text: 'You tell me what the website should do and who it is for. I ask a lot of questions here.' },
    { title: 'Plan and design', text: 'I share the page structure, then real screens in the browser. Changing direction is cheap at this stage.' },
    { title: 'Build', text: 'I build it page by page on a private link, so you watch it grow and give feedback as we go.' },
    { title: 'Launch and get found', text: 'I set up the search basics, launch the site and check that Google can read every page.' },
  ],
  // Written around what people search for: "Shreya Meshram", "UI/UX designer Nagpur",
  // "frontend developer Nagpur", "website designer Nagpur", "SEO Nagpur", "website redesign".
  faq: [
    {
      q: 'Who is Shreya Meshram?',
      a: 'Shreya Meshram is a UI/UX designer and frontend developer in Nagpur and the UI/UX Tech Lead at Bizleap. She designs websites, builds them in Next.js and React, and sets them up so Google can find them.',
    },
    {
      q: 'Are you a UI/UX designer in Nagpur?',
      a: 'Yes. I am a UI/UX designer based in Nagpur. I plan how your website should work and design every screen for phones and laptops, for businesses in Nagpur and beyond.',
    },
    {
      q: 'Do you also work as a frontend developer in Nagpur?',
      a: 'Yes. Along with design, I work as a frontend developer in Nagpur, building websites in Next.js and React. Because I design and build myself, the website you get looks exactly like the design you approved.',
    },
    {
      q: 'Can you design and build a website for my business in Nagpur?',
      a: 'Yes. As a website designer in Nagpur, I take your website from the first plan to launch: page structure, design, development and the search setup, all handled by one person.',
    },
    {
      q: 'Do you offer SEO services in Nagpur?',
      a: 'Yes. I do technical SEO, titles and content structure, structured data, local SEO and Google Business Profile, and Search Console setup. I never promise a ranking position, but ASMA reached the top 3 on Google for "stock market classes in Nagpur".',
    },
    {
      q: 'Can you redesign my website without losing my Google rankings?',
      a: 'Yes. In a website redesign I first review what to keep and what to fix, then rebuild it with a new design and faster code, and move your old links safely so you keep what already ranks.',
    },
    {
      q: 'How do we start a project?',
      a: 'Email me what the website should do and who it is for. We talk it through, then I share the page plan before any design begins.',
    },
  ],
  audience: [
    { title: 'Local businesses', text: 'Shops, clinics and academies in Nagpur and beyond that need to show up when people search nearby.' },
    { title: 'New brands', text: 'Founders who need a first website that looks premium from day one and is ready for ads and search.' },
    { title: 'Brands with an old site', text: 'Businesses whose website feels dated, loads slowly or brings no enquiries from Google.' },
  ],
};

export const blogPage = {
  title: 'Blog: UI/UX, frontend and SEO case studies',
  description: 'Case studies and notes by Shreya Meshram on UI/UX design, frontend development and SEO, with the problems, the numbers and what changed.',
  lead: 'How things were really made, including what went wrong first.',
};