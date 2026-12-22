// Blog posts and case studies, newest first.
//
// To add one: copy a block, change the words, and give it a new "slug" (the end of its address).
// `draft: true` hides a post from the site and from Google.
// `project` links it to a project on the Work page. Use the project's id from site.js.
// Also add its address to public/sitemap.xml.
//
// Parts can be: { text }, { heading }, { list: [] }, { table: [[head], [row]] } or { image, alt, width, height, caption }.

export const posts = [
  {
    slug: 'building-a-portfolio-with-hands-that-reach',
    kind: 'Case study',
    project: '',
    title: 'How I built a portfolio where a human and a robot hand reach for each other',
    description: 'The idea, the four problems that nearly broke it, and how the opening went from a 30-second freeze to under 2 seconds.',
    date: '2026-12-18',
    image: '/blog/portfolio-hands.jpg',
    imageAlt: 'A human hand and a robot hand almost touching, with a blue light between the fingertips',
    parts: [
      { text: 'I wanted the first screen of this website to say one thing without a paragraph: human ideas, in code. A human hand comes in from the left, a robot hand from the right, and they almost touch. Getting there took many more tries than I expected.' },
      { heading: 'The idea came last' },
      { text: 'The first versions had a flower, flowing silk and an X-ray lens. Each one looked fine and said nothing about me. The hands worked because they explain my job: I take what people need and turn it into something a computer can run.' },
      { text: 'The idea came from a reference video I liked. I kept the feeling and made my own hands, colours, words and tunnel.' },
      { heading: 'Problem 1: the hands moved like a slideshow' },
      { text: 'My first version slowed down a short clip. At rest you saw only about 9 new pictures a second, so the movement looked broken. The video was fine. The way I played it was not.' },
      { heading: 'Problem 2: ghost fingers' },
      { text: 'Next, I faded one picture into the next. It was smooth, but for a moment you could see two fingers, slightly apart. The fix was to stop fading. Now the graphics card uses a map of how every pixel moves, and bends the finger from one position to the next.' },
      { heading: 'Problem 3: a 30-second freeze' },
      { text: 'Then the page got stuck on the logo. The browser was unpacking the same large picture 96 times. Unpacking it once, in the background, fixed it.' },
      { table: [['Test', 'Before', 'After'], ['Logo screen closes', 'About 30 seconds', 'Under 2 seconds'], ['Same test, processor slowed 4 times', 'About 96 seconds', 'About 2 seconds']] },
      { heading: 'Problem 4: a tunnel that felt like a different website' },
      { text: 'After the hands, you fly through a tunnel of light. The first tunnel was too grey and too white next to a black page. I made the background true black, matched the blue to the robot hand, and let the lights come up as you scroll in.' },
      { text: 'The whole tunnel is made from one image of 43 KB. On slow devices it lowers its own detail. In a test on a computer without a graphics card, that took it from 16 to about 50 frames a second.' },
      { heading: 'What I learned' },
      { list: [
        'Test how long a page takes to load, not only how smooth it looks afterwards.',
        'One strong moment is enough. Every extra effect I removed made the hands better.',
        'If an animation covers your name, it has to move out of the way.',
        'AI tools make drafts quickly. Choosing what is good still takes a person.',
      ] },
      { text: 'I used AI tools for the images, the hand clips and much of the code. The direction, the choices and the many rounds of "no, not like this" were mine.' },
    ],
  },
];

export const livePosts = posts.filter((post) => !post.draft);
