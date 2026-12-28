# Shreya Meshram – portfolio

The personal website of Shreya Meshram, UI/UX Designer & Creative Developer and Tech Lead at Bizleap, Nagpur.
Live at **https://shreyameshram.in**.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Lenis. Plain JavaScript, no TypeScript.
Every page is static, so it is fast and needs no server.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # check that the site builds before pushing
```

## Where things are

| What | Where |
| --- | --- |
| Name, links, projects, client logos, skills, quick facts | `src/data/site.js` |
| Blog posts and case-study notes | `src/data/posts.js` |
| Case-study page content | `src/data/stories.js` |
| Text of the About, Work and Services pages | `src/data/pages.js` |
| Pages | `src/app/` |
| Components | `src/components/` |
| Styles, split by part of the site | `src/styles/` (loaded in order from `src/app/globals.css`) |
| Pictures | `public/` |

## Common jobs

**Add a blog post.** Copy a block in `src/data/posts.js`, change the words and give it a new `slug`.
The sitemap picks it up on its own. When you change a post later, add `updated: 'YYYY-MM-DD'`.

**Add or change a picture.** Put it in `public/work` (or `about`, `menu`, `proof`, `silk`), then run

```bash
python scripts/make-image-sizes.py
```

This saves smaller copies (640, 960 and 1280px wide) next to it and updates `src/data/imageSizes.js`,
so phones download a smaller file. Needs Python 3 with Pillow (`pip install pillow`).
A picture without copies still works; it is just always downloaded at full size.

**The hero hands.** `public/hands` holds the hand pictures and their motion maps. The `-small` files are
the same pictures at a lower size for screens up to 820px wide.

**Add a style.** Put it in the file in `src/styles/` for that part of the site. The files load in number
order, and a later file can override an earlier one, so keep the order in `globals.css`.

## SEO

- Page titles, descriptions and canonical addresses: `src/lib/seo.js` and each page's `metadata`.
- Structured data for Google (Person, WebSite, breadcrumbs, articles): `src/app/layout.jsx` and the pages.
- Other profiles that help Google recognise the same person: `profiles` in `src/data/site.js`.
- `/sitemap.xml` is made by `src/app/sitemap.js`. `public/robots.txt` points to it.
- `public/llms.txt` is a short summary for AI search tools. Keep it in step with `site.js`.

## Analytics

Vercel Web Analytics is loaded in `src/app/layout.jsx` on the live site only. Turn it on in the Vercel
project under **Analytics**. Sent enquiries (WhatsApp or email) are counted as the event `Enquiry sent`;
Vercel shows custom events on its paid plans.

## Deploy

Pushed to GitHub, deployed on Vercel. The domain `shreyameshram.in` uses Vercel's nameservers.