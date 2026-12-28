// Blog posts and case studies, newest first.
//
// To add one: copy a block, change the words, and give it a new "slug" (the end of its address).
// `draft: true` hides a post from the site and from Google.
// `project` links it to a project on the Work page. Use the project's id from site.js.
// The sitemap (src/app/sitemap.js) picks it up on its own. If you change a post later, add
// `updated: 'YYYY-MM-DD'` so Google knows to look again.
//
// Parts can be: { text }, { heading }, { list: [] }, { table: [[head], [row]] } or { image, alt, width, height, caption }.

export const posts = [
  {
    slug: 'designing-watch-inc-as-a-digital-collection',
    kind: 'Case study',
    project: 'watch-inc',
    title: 'Watch Inc: one brand, six stones',
    description: 'Why I gave each of Watch Inc’s six stone watches its own scene instead of a product grid, and how the site still feels like one brand.',
    date: '2026-12-16',
    image: '/work/watch-inc-hero.webp',
    imageAlt: 'Watch Inc website hero with a watch and a dark editorial layout',
    parts: [
      { text: 'Watch Inc makes six limited watches, and every dial is cut from a different natural stone: citrine, rose quartz, amethyst, tiger’s eye, sunstone and sodalite. Each watch also has its own name and its own meaning. Overflow is about having more than enough. Hush is about quiet. Cadence is about saying the right thing.' },
      { text: 'The brief sounded simple: build a launch website and collect a waitlist. The hard part was hidden inside it. How do you give six very different stones their own mood, and still make the site feel like one brand? This note is about the one decision that answered that question.' },
      { heading: 'The obvious answer was a product grid' },
      { text: 'Most watch websites start with a grid: six photos on a white background, a name and a price under each. It is clear and quick to build. But it makes every watch look the same size, the same weight and the same importance. A citrine dial and a sodalite dial become two thumbnails next to each other.' },
      { text: 'For a brand where the stone is the whole story, that felt wrong. People were not choosing between six specifications. They were choosing the stone and the feeling that matched them.' },
      { heading: 'The decision: one scene for every stone' },
      { text: 'Instead of a grid, I gave each watch its own place. Every stone got a setting that matched its colour and its meaning, so moving from one watch to the next feels like walking into a different room of the same house.' },
      {
        list: [
          'Overflow, the citrine watch, sits in warm golden light.',
          'Hush, the amethyst watch, sits in a calm purple dusk.',
          'Wildfire, the sunstone watch, sits in front of a canyon at sunset.',
          'Cadence, the sodalite watch, sits in deep blue tones.',
        ]
      },
      { text: 'The showcase on the home page lets you move through these scenes one by one. Each watch also has its own page with its story, its stone and its details, so a visitor who falls for one can read everything about it.' },
      { heading: 'Keeping six moods inside one brand' },
      { text: 'Six different scenes can easily turn into six different websites. To stop that, everything around the scenes stays the same:' },
      {
        list: [
          'The same typefaces and type sizes on every page.',
          'The same layout for every watch page, so people always know where to look.',
          'The same slow, calm motion between scenes.',
          'The same navigation and the same waitlist action everywhere.',
        ]
      },
      { text: 'Only the colour and the setting change. That is what lets each stone feel special without the brand falling apart.' },
      { heading: 'A stone picker instead of filters' },
      { text: 'A normal store would offer filters: price, strap, size. Watch Inc does not need them, because there are only six watches and the real question is which stone feels like you. So the site has a stone picker. You choose a stone, and the site shows you the watch and the place that belong to it.' },
      { text: 'It is a small feature, but it changes the tone of the whole visit. You are exploring, not filtering.' },
      { heading: 'Motion with a job' },
      { text: 'The site uses GSAP for animation and Lenis for smooth scrolling. I tried to make every movement do something useful: reveal a stone, lead to the next watch, or draw the eye to the waitlist. If an animation was only there to look impressive, I removed it.' },
      { text: 'The movement is slow on purpose. These are watches people will wear for years, so the website should feel unhurried too.' },
      { heading: 'Why the site is static' },
      { text: 'All of this runs as a static Next.js site. There is no server building pages while the visitor waits, so pages open quickly even with large scenes. For a launch website, where the goal is a fast first impression and a working waitlist, that was the right trade.' },
      { heading: 'What I would take to the next project' },
      {
        list: [
          'When the product is the story, do not hide it in a grid.',
          'Let one thing change, and keep everything else the same.',
          'Replace generic store features with one that fits the product, like a stone picker.',
          'Give every animation a job, or remove it.',
        ]
      },
      { link: { href: '/work/watch-inc', label: 'See the full Watch Inc case study' } },
      { link: { href: '/services', label: 'See my UI/UX and frontend services' } },
    ],
  },
  {
    slug: 'designing-icw-by-suko-for-online-shopping',
    kind: 'Case study',
    project: 'suko',
    title: 'Shop by moment: designing ICW by SUKO',
    description: 'Why the ICW by SUKO workwear store is organised by moments like Boardroom and After hours, and how it feels like a personal boutique.',
    date: '2026-12-18',
    image: '/work/suko-hero.webp',
    imageAlt: 'ICW by SUKO online store with a model in a tailored blazer',
    parts: [
      { text: 'ICW by SUKO sells tailored suits, blazers and trousers for women leaders in India, directly online. The brand did not want to feel like a marketplace. It wanted online shopping to feel like walking into a personal boutique, where someone helps you choose.' },
      { text: 'I worked on the design, the frontend and the backend of the store. This note is about the one idea that shaped the whole shopping experience: letting people shop by moment instead of by category.' },
      { heading: 'How most clothing stores are organised' },
      { text: 'Most online stores are organised the way a warehouse is organised: blazers, trousers, shirts, dresses. That makes sense to the people who stock the shelves. It makes less sense to the person shopping.' },
      { text: 'A woman buying workwear rarely thinks "I need a blazer". She thinks "I have a board meeting on Monday" or "I am presenting to investors next week". The occasion comes first, and the clothes follow.' },
      { heading: 'The decision: shop by moment' },
      { text: 'So the main way to shop ICW by SUKO is by moment. The store is organised around five moments in a working woman’s week:' },
      {
        list: [
          'Boardroom: for meetings where you need to look in charge.',
          'Founder: for days when you are building and pitching.',
          'Presentation: for when everyone is looking at you.',
          'After hours: for dinners and events after work.',
          'Essentials: the pieces you wear again and again.',
        ]
      },
      { text: 'Each moment has its own photo and its own collection. The traditional categories still exist for people who know exactly what they want, but they are not the first thing you see.' },
      { heading: 'Making it feel like a boutique' },
      { text: 'A boutique is not only about how clothes are arranged. It is about attention. To bring some of that online, the store includes a personal styling page, where a customer can ask for help choosing an outfit, instead of guessing alone.' },
      { text: 'The visual design supports the same feeling. Large, calm photos of real outfits. Plenty of space around each product. Details like stitching and buttons shown up close, because quality is what customers are paying for.' },
      { heading: 'Keeping checkout simple' },
      { text: 'A beautiful store loses customers if paying is hard. The checkout is short and supports UPI, which is how most people in India prefer to pay online. Customers can also save pieces to a wishlist and apply coupons without leaving the flow.' },
      { heading: 'The part customers never see' },
      { text: 'A store is only as good as the team running it. If adding a product or updating stock is painful, the website slowly goes out of date. So I built one admin panel where the team manages products, stock, coupons and orders in one place.' },
      { text: 'The store front is built with React, Tailwind CSS, Framer Motion and Lenis. Behind it, an Express server and a PostgreSQL database keep products, stock and orders in sync.' },
      { heading: 'What this project taught me' },
      {
        list: [
          'Organise a store around how customers think, not how the stock room is organised.',
          'A small personal touch, like a styling page, can change how a whole brand feels.',
          'Checkout deserves as much design attention as the home page.',
          'Design the admin side too. The team using it every day is also a user.',
        ]
      },
      { link: { href: '/work/suko', label: 'See the full ICW by SUKO case study' } },
      { link: { href: '/services', label: 'See my design and development services' } },
    ],
  },
  {
    slug: 'nextjs-frontend-performance-checklist',
    kind: 'Guide',
    project: '',
    title: 'My Next.js frontend performance checklist',
    description: 'The seven checks I run before every Next.js launch: images, layout shift, JavaScript, animation, responsive layout, SEO basics and real-phone testing.',
    date: '2026-12-21',
    image: '/work/form6-hero.webp',
    imageAlt: 'FORM6 homepage showing CORE and PRIME supplement ranges',
    parts: [
      { text: 'A website can feel fast on the laptop it was built on and still feel slow on a phone with a weak connection. Most visitors to the sites I build arrive on a phone, often on mobile data, so that is the visit I check before anything goes live.' },
      { text: 'This is the checklist I go through on every Next.js project before launch. None of it is exotic. It is the set of small, boring checks that decide whether the first screen shows up quickly, whether the page jumps around while it loads, and whether Google can read what is on it.' },
      { heading: 'Find the largest thing on the first screen' },
      { text: 'Google measures how long the biggest visible element takes to appear. It calls this Largest Contentful Paint. On most marketing sites, that element is the hero image, a hero video or a very large heading.' },
      { text: 'So the first question is simple: what is the largest thing a visitor sees, and how heavy is it? I open the page on a throttled phone profile in Chrome DevTools and look at what arrives last. Usually the answer is an image that is far bigger than it needs to be.' },
      {
        list: [
          'Export images at the size they are actually shown, not straight from the camera or the design file.',
          'Use WebP or AVIF instead of large PNG or JPEG files.',
          'Load the hero image early, and let images further down the page load lazily.',
          'Keep hero videos short, compressed and muted, with a still poster image so the first screen is never empty.',
        ]
      },
      { heading: 'Stop the page from jumping' },
      { text: 'Nothing feels cheaper than a button moving just as you tap it. Google measures this as Cumulative Layout Shift. It happens when the browser does not know how much space something needs until it has loaded.' },
      { text: 'The fix is to reserve the space in advance. Every image gets a width and a height, or a fixed aspect ratio in CSS. Fonts are loaded with next/font, so the fallback font and the real font take up almost the same space. Banners and cookie bars sit on top of the page instead of pushing it down.' },
      { heading: 'Keep client-side JavaScript intentional' },
      { text: 'The App Router makes every component a server component by default, and that is a good default. Server components send HTML, not JavaScript, so the browser has less to download and run.' },
      { text: 'I only add "use client" where something truly needs the browser: a scroll animation, a menu that opens, a form that reacts as you type. Text, headings, metadata and structured data stay on the server. When a section needs one small interactive part, I make only that part a client component, not the whole section.' },
      { text: 'Before launch I look at the JavaScript each page loads. If a large library is only used for one small effect, I either replace it with a few lines of my own code or load it only on the page that needs it.' },
      { heading: 'Be honest about animation' },
      { text: 'I like motion, and my own portfolio uses a lot of it. But every scroll effect has a cost. Animations that change transform and opacity are cheap for the browser. Animations that change width, height, top or left make the browser recalculate the layout on every frame, and on a phone that shows up as stutter.' },
      {
        list: [
          'Animate transform and opacity, not layout properties.',
          'Update scroll effects inside requestAnimationFrame, not on every scroll event.',
          'Respect prefers-reduced-motion for people who turn animation off.',
          'Remove an effect if it does not help the visitor understand something.',
        ]
      },
      { heading: 'Test the uncomfortable widths' },
      { text: 'A page is not responsive because it looks right at one phone width. I check a small phone around 360 pixels wide, a large phone, a tablet, a normal laptop and a wide desktop, and I drag the window slowly between them. Long headings, fixed layers and horizontal sections are where things usually break.' },
      { heading: 'Check what search engines see' },
      { text: 'Performance and SEO overlap more than people think. A page that loads quickly but hides its content behind JavaScript, or has no clear title, still has a problem. Before launch, every page should have:' },
      {
        list: [
          'One h1 that says what the page is about.',
          'A title of about 60 characters and a description of about 155.',
          'A canonical URL, so Google knows which version of the page is the real one.',
          'Real alt text on images that carry meaning, and empty alt text on decorative ones.',
          'Normal links between pages, so both people and crawlers can move around the site.',
          'Structured data where it fits, such as Person, Service, FAQ or BlogPosting.',
        ]
      },
      { heading: 'Measure on a real phone, then measure again' },
      { text: 'Lighthouse in DevTools is useful for spotting problems, but it is a lab test on your own computer. PageSpeed Insights shows the same lab test plus real data from Chrome users, once a site has enough visitors. I use both, and I always open the finished site on an actual mid-range Android phone before calling it done.' },
      { text: 'My target before launch is a mobile PageSpeed score of 90 or above. The score itself is less important than what it points to: a large image, a slow font, a heavy script. Fix those, and the score usually follows.' },
      { heading: 'The short version' },
      {
        table: [
          ['Check', 'What I look for'],
          ['Largest visual', 'Right size, modern format, loaded early'],
          ['Layout shift', 'Width and height on every image, next/font for fonts'],
          ['JavaScript', 'Server components by default, small client parts only'],
          ['Animation', 'Transform and opacity only, reduced-motion respected'],
          ['Responsive', 'Small phone to wide desktop, nothing breaking in between'],
          ['Search basics', 'One h1, title, description, canonical, alt text, links'],
          ['Measurement', 'Lighthouse, PageSpeed Insights and a real phone'],
        ]
      },
      { text: 'None of these checks takes long on its own. Skipping them is what makes a beautiful website feel slow.' },
      { link: { href: '/services', label: 'See my frontend development service' } },
      { link: { href: '/blog/local-seo-checklist-for-a-nagpur-business', label: 'Read the local SEO checklist' } },
    ],
  },
  {
    slug: 'local-seo-checklist-for-a-nagpur-business',
    kind: 'Guide',
    project: '',
    title: 'Local SEO checklist for a Nagpur business',
    description: 'An eight-step local SEO checklist for Nagpur businesses: Google Business Profile, consistent details, service pages, reviews and what to measure.',
    date: '2026-12-23',
    image: '/work/asma-photo.webp',
    imageAlt: 'A dark website screen used for a local business SEO case study',
    parts: [
      { text: 'When someone in Nagpur searches for a dentist, a coaching class, a clothing store or a website designer, Google does not just show the biggest websites. It tries to show businesses that are close, relevant and trustworthy. Local SEO is the work of making sure your business is one of them.' },
      { text: 'It is not about adding the word "Nagpur" to every sentence. It is about making it easy for both Google and a real person to understand three things quickly: what you do, where you do it, and how to contact you. This is the checklist I start with for a local business.' },
      { heading: 'Claim and complete your Google Business Profile' },
      { text: 'For most local searches, the first thing people see is not a website but the map results, with a few businesses, their reviews and a call button. Those come from Google Business Profile. If you have not claimed yours, start there.' },
      {
        list: [
          'Choose the most accurate main category. It matters more than most people expect.',
          'Add your exact address, or your service area if customers do not visit you.',
          'Add opening hours, including holiday hours when they change.',
          'Add a phone number that is actually answered, and a link to your website.',
          'Upload real photos of your place, your team and your work, not stock images.',
          'Write a short, honest description of what you offer.',
        ]
      },
      { heading: 'Make your details match everywhere' },
      { text: 'Your business name, address and phone number should be written the same way on your website, your Google profile, Justdial, IndiaMART, Facebook, Instagram and anywhere else you are listed. If one place says "Wardha Road" and another says "Wardha Rd., near the square", Google has to guess whether they are the same business.' },
      { text: 'Put these details in plain text on your website, usually in the footer and on the contact page. A phone number inside an image cannot be read by Google, and cannot be tapped on a phone.' },
      { heading: 'Give each real service its own page' },
      { text: 'One page that lists everything you do cannot rank well for all of it. If you offer root canal treatment and teeth whitening, or IIT coaching and NEET coaching, each of those deserves its own page with its own title.' },
      { text: 'A good service page answers what a customer would ask before calling: what the service is, who it is for, roughly how long it takes, what happens at the first visit, and how to book. Only create pages for services you genuinely offer. Thin pages made only for keywords tend to do more harm than good.' },
      { heading: 'Write the way your customers search' },
      { text: 'Think about the words a customer would actually type or say. People rarely search for "comprehensive oral healthcare solutions". They search for "dentist near Dharampeth" or "tooth pain doctor open Sunday". Use those plain words in your headings and text.' },
      { text: 'Mention the areas you really serve, such as Dharampeth, Sitabuldi, Manish Nagar or Wardha Road, where it is natural, for example on your contact page or in a sentence about where your customers come from. Do not stuff a list of every locality into the footer.' },
      { heading: 'Get the technical basics right' },
      {
        list: [
          'Every page has a clear title, ideally with the service and the city, for example "Physiotherapy clinic in Nagpur".',
          'Every page has one main heading and a short description.',
          'The site works well on a phone, because most local searches happen on one.',
          'The site loads quickly on mobile data.',
          'Your address and opening hours are marked up with LocalBusiness structured data.',
          'The site is connected to Google Search Console, so you can see which searches bring visitors.',
        ]
      },
      { heading: 'Ask for reviews, and reply to them' },
      { text: 'Reviews influence both Google and the person deciding whether to call you. The simplest method is to ask happy customers directly, at the right moment, with a short link to your review page. Never buy reviews or write them yourself. Besides being dishonest, it breaks Google’s rules and can get a profile suspended.' },
      { text: 'Reply to reviews, including the negative ones. A calm, helpful reply to a complaint often builds more trust than a row of five-star ratings.' },
      { heading: 'Connect your pages' },
      { text: 'Link your home page to your service pages, your service pages to examples of your work, and every important page to a clear contact or booking action. Internal links help visitors find what they need, and they help Google understand which pages matter most.' },
      { heading: 'Measure, and be patient' },
      { text: 'Check Search Console and your Google Business Profile insights once a month. Look at which searches bring people in, how many people call or ask for directions, and which pages they visit. Improve the pages that get attention but no enquiries.' },
      { text: 'Local SEO usually takes a few months to show clear results. Anyone who guarantees a number one position on Google is promising something no one can honestly promise.' },
      { heading: 'Checklist at a glance' },
      {
        table: [
          ['Step', 'Done when'],
          ['Google Business Profile', 'Claimed, right category, hours, photos, description'],
          ['Consistent details', 'Same name, address and phone everywhere'],
          ['Service pages', 'One clear page for each real service'],
          ['Customer language', 'Headings use the words people actually search'],
          ['Technical basics', 'Titles, headings, mobile, speed, structured data, Search Console'],
          ['Reviews', 'Asking regularly, replying to every review'],
          ['Internal links', 'Every page leads to a service or a contact action'],
          ['Measurement', 'Monthly check of searches, calls and enquiries'],
        ]
      },
      { link: { href: '/services', label: 'Explore my SEO services' } },
      { link: { href: '/#contact', label: 'Ask about SEO for your business' } },
    ],
  },
  {
    slug: 'my-ui-ux-to-frontend-workflow',
    kind: 'Process',
    project: '',
    title: 'My workflow from idea to live website',
    description: 'The eight steps I follow on most projects, from the first question to launch, combining UI/UX design, frontend development and SEO.',
    date: '2026-12-25',
    image: '/work/suko-presentation.webp',
    imageAlt: 'A woman in a tailored blazer presenting, from the ICW by SUKO website',
    parts: [
      { text: 'I work across UI/UX design, frontend development and SEO. That is unusual, and it changes how a project runs. Instead of a designer handing a file to a developer, who later hands a site to an SEO person, one person carries the idea all the way to the live website.' },
      { text: 'This is the workflow I follow on most projects, from the first conversation to launch. It is not a strict process. It is the order that has caused me the fewest surprises.' },
      { heading: 'Understand the job of the website' },
      { text: 'Before I think about colours or fonts, I want to know what the website is for. Is it there to sell products, collect enquiries, build trust before a sales call, or collect a waitlist? Who will visit it, on what device, and what should they do next?' },
      { text: 'I write the answer in one sentence. For example: "A visitor should understand the six watches and join the waitlist." Every later decision is checked against that sentence.' },
      { heading: 'Collect references for a reason' },
      { text: 'I collect a lot of references, but I never copy a whole website. I save a reference because one part of it solves a problem I have: a menu that works well on phones, a way of showing products, a scroll effect that explains something, a type scale that feels calm.' },
      { text: 'Next to each reference I note what I want to take from it. That stops a project from becoming a collage of other people’s work.' },
      { heading: 'Plan the pages and the path' },
      { text: 'Next I plan the pages and the path a visitor takes through them. Which page do most people land on? What do they need to see first? Where does each page lead? This is also when I think about search: which page should answer which question, and what each page should be called.' },
      { heading: 'Design in the browser' },
      { text: 'Instead of finishing a full design in a design tool and then building it, I design directly in code. I start rough, with real text and real images where possible, and refine it in the browser.' },
      {
        list: [
          'Spacing and type are tested at real screen sizes from day one.',
          'Motion is tried on the real page, not imagined in a static frame.',
          'Problems on small phones show up early, when they are cheap to fix.',
          'The client sees something that actually works, not a picture of it.',
        ]
      },
      { heading: 'Build it properly' },
      { text: 'Once the direction is clear, I build the website properly, usually with Next.js or React. Content stays server-rendered where possible, images are sized correctly, and interactive parts only load where they are needed. I test on a small phone, a large phone, a laptop and a wide screen.' },
      { heading: 'Polish the details that build trust' },
      { text: 'Some details are easy to skip and very noticeable when missing. I check them on every project:' },
      {
        list: [
          'Text is readable, with enough contrast.',
          'Every link and button works with a keyboard.',
          'Nothing jumps around while the page loads.',
          'Forms explain what went wrong when something is missing.',
          'The site still makes sense with animation turned off.',
        ]
      },
      { heading: 'Finish with search in mind' },
      { text: 'Before launch, every page gets a clear title and description, one main heading, descriptive image text, sensible internal links and structured data where it fits. I add a sitemap, connect Google Search Console and check that Google can read every page.' },
      { heading: 'Launch, then keep watching' },
      { text: 'Launch is not the end. In the first weeks I check Search Console, page speed and how people actually use the site, then fix what is not working. Small improvements after launch often matter more than one more feature before it.' },
      { heading: 'Why this works for me' },
      { text: 'Because design, code and search sit with one person, decisions do not get lost between teams. A design idea is tested in code the same day, and an SEO need shapes the page structure from the start instead of being squeezed in at the end.' },
      { link: { href: '/services', label: 'See my services' } },
      { link: { href: '/#contact', label: 'Start a project conversation' } },
    ],
  },
  {
    slug: 'from-intern-to-ui-ux-tech-lead',
    kind: 'Personal note',
    project: '',
    title: 'From web intern to UI/UX Tech Lead',
    description: 'How I went from web development intern to UI/UX Tech Lead at Bizleap in six months, and what changed in how I design, build and think about search.',
    date: '2026-12-27',
    image: '/work/aiveeno-photo.webp',
    imageAlt: 'A technology team working beside a server rack',
    parts: [
      { text: 'In June 2026 I joined Bizleap, a digital agency in Nagpur, as a web development intern. By December 2026 I was the company’s UI/UX Tech Lead. I am still a final-year B.Tech student at G.H. Raisoni University, Amravati, so this has been a year of learning in two places at once.' },
      { text: 'Six months is not a long time, and I do not want to make it sound bigger than it is. But the way I think about my work changed a lot in that time, and writing it down helps me see what actually made the difference.' },
      { heading: 'Starting as an intern' },
      { text: 'When I started, my job was mostly to build what I was given. A design would arrive, and I would turn it into pages. I knew HTML, CSS and JavaScript, and I was learning React and Next.js properly for the first time on real client projects.' },
      { text: 'The first thing I noticed was how different a real project is from a college assignment. There is a client with a business to run, a deadline that does not move, and a website that real people will use on phones I have never seen. A page that looked fine on my laptop was not finished.' },
      { heading: 'The first shift: owning the result' },
      { text: 'Writing a component is one task. Owning the outcome is another. Slowly I started asking different questions. Is this page clear to someone who has never heard of this brand? Does it work on a small phone? Does it load quickly on mobile data? Can someone using only a keyboard get through it?' },
      { text: 'Those questions made my work slower at first and much better later. They also made it easier for people to trust me with more of a project, not just the part I was asked to build.' },
      { heading: 'The second shift: designing in the browser' },
      { text: 'I began to notice that many problems came from the gap between a static design and the real page. Spacing that looked good in a mockup felt cramped on a phone. An animation that looked smooth in a video stuttered in the browser.' },
      { text: 'So I started designing directly in code. Instead of finishing a design and then building it, I build a rough version early and refine it in the browser. It lets me test real text, real screen sizes and real motion from the start. Today this is how I design almost everything, including this portfolio.' },
      { heading: 'The third shift: SEO is part of the product' },
      { text: 'Working at an agency, I saw the other side of websites: clients do not only want something beautiful, they want customers to find it. A beautiful website that nobody can find has a problem. A searchable website that is hard to use has a different problem.' },
      { text: 'So I learned the SEO basics properly: page titles, headings, structured data, sitemaps, internal links, page speed and Google Search Console. Now I think about search from the first page structure, not as a task at the end.' },
      { heading: 'What changed when I became Tech Lead' },
      { text: 'In December 2026 I became UI/UX Tech Lead. The biggest change was not the technical work. It was being responsible for decisions that affect other people’s work.' },
      {
        list: [
          'Making the next step clear, so the team is not waiting on me.',
          'Reviewing work for quality without slowing everything down.',
          'Explaining design decisions in plain words to clients and teammates.',
          'Deciding what not to build, which is often harder than deciding what to build.',
        ]
      },
      { text: 'A Tech Lead role does not mean having every answer. Most days it means asking good questions, keeping quality visible and helping the team move from an idea to something real.' },
      { heading: 'Balancing work and college' },
      { text: 'I am still finishing my degree, and I will graduate in 2027. Balancing client deadlines with college is not always easy. What helps is that each side makes the other more useful: college gives me fundamentals, and work shows me why they matter.' },
      { heading: 'What I would tell someone starting an internship' },
      {
        list: [
          'Care about the person who will use the website, not only the task on your list.',
          'Test everything on a real phone before you say it is done.',
          'Learn a little about design, code and SEO, because the best decisions sit between them.',
          'Ask questions early. Fixing a misunderstanding on day one is cheap; fixing it at launch is not.',
          'Write down what you learn. You will forget more than you think.',
        ]
      },
      { heading: 'What I am still learning' },
      { text: 'Leading well, writing clearer briefs, estimating time honestly and saying no politely are all things I am still working on. I expect this list to keep changing, and I think that is a good sign.' },
      { link: { href: '/about', label: 'Read more about me' } },
      { link: { href: '/services', label: 'See what I can build for you' } },
    ],
  },
];

// newest first, by date
export const livePosts = posts.filter((post) => !post.draft).sort((a, b) => b.date.localeCompare(a.date));

// Reading time in minutes, at about 200 words a minute.
export const readTime = (post) => {
  const words = (post.parts || [])
    .map((part) => [part.text, part.heading, ...(part.list || []), ...((part.table || []).flat())].filter(Boolean).join(' '))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

// The address part for a heading, so the "On this page" links can jump to it.
export const anchor = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');