// The words on the About, Work, Services and Blog pages.

export const aboutPage = {
  title: 'About: UI/UX Tech Lead at Bizleap',
  description: 'Shreya Meshram is the UI/UX Tech Lead at Bizleap. Read how she works across design, frontend and SEO, and how she went from intern to Tech Lead.',
  lead: 'I am the UI/UX Tech Lead at Bizleap, a digital marketing and technology agency in Nagpur. I design websites, build the frontend and plan how people will find them.',
  parts: [
    {
      title: 'Why I do all three',
      text: [
        'A design can look right in a picture and still fail once it is built, so I design directly in code and see the real thing from the first day. A fast site can still be invisible on Google. I learned design, code and search together so that nothing gets lost between them.',
        'When one person understands all three, small decisions get easier. A heading is a design choice, a line of code and something Google reads.',
      ],
    },
    {
      title: 'How I work',
      text: [
        'I start with what the visitor needs to do, then design the shortest way there. I build the important screens early, because problems show up faster in a browser than in a picture.',
        'I test on slow devices and small screens, and I remove anything that does not help the visitor.',
      ],
    },
    {
      title: 'What I use',
      text: ['JavaScript, React, Next.js and Tailwind CSS for the frontend, with GSAP and Lenis for movement and smooth scrolling. Search Console, structured data and Google Business Profile for search. I also use AI tools for images, video and code, and I check their work before it goes live.'],
    },
  ],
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
  title: 'UI/UX design, frontend and SEO services',
  description: 'UI/UX design, React and Next.js frontend development, and SEO by Shreya Meshram. One person from first idea to a website people can find.',
  lead: 'UI/UX design, frontend development and SEO. You can ask me for one of these or all three. Together they cover a website from the first idea to the first visitor.',
  services: [
    {
      id: 'ui-ux-design',
      name: 'UI/UX design',
      text: 'I plan how your website or app should work, then design the screens. The goal is simple: a new visitor should know what to do without being told.',
      items: ['User flows and page structure', 'Screens designed in the browser, for phone and desktop', 'A working version to click through before the full build', 'A small design system, so new pages stay consistent'],
    },
    {
      id: 'frontend-development',
      name: 'Frontend development',
      text: 'I turn the design into a real website with React and Next.js. It matches the design, works on every screen size and stays fast.',
      items: ['Responsive websites and interfaces', 'Scroll animation with GSAP and Lenis that stays smooth', 'Connection to your APIs', 'Speed and accessibility checks'],
    },
    {
      id: 'seo',
      name: 'SEO',
      text: 'I make sure Google can read your site and understand who it is for. This starts with clean pages and clear words, not tricks.',
      items: ['Technical SEO: sitemap, structured data, speed', 'On-page SEO: titles, headings and content', 'Local SEO and Google Business Profile', 'Search Console setup and fixes'],
    },
  ],
  steps: [
    { title: 'Talk', text: 'You tell me what the website should do for you, and who it is for.' },
    { title: 'Design', text: 'I share the structure first, then working screens in the browser. You can change direction here at low cost.' },
    { title: 'Build', text: 'I build it page by page, and you watch it grow on a private link.' },
    { title: 'Get found', text: 'I set up the search basics, launch the site and check that Google can read it.' },
  ],
};

export const blogPage = {
  title: 'Blog: UI/UX, frontend and SEO case studies',
  description: 'Case studies and notes by Shreya Meshram on UI/UX design, frontend development and SEO, with the problems, the numbers and what changed.',
  lead: 'How things were really made, including what went wrong first.',
};