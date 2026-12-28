import { address } from '@/lib/seo';
import { projects } from '@/data/site';
import { livePosts } from '@/data/posts';

// The list of pages Google should know about, served at /sitemap.xml.
// It is made from the projects in site.js and the posts in posts.js, so a new project
// or post is added here on its own. Drafts are left out.
//
// `lastmod` is only given where the date is real: a post's date (or its `updated`
// date, if you set one), and the newest post for the home page and the blog.
export const dynamic = 'force-static';

const url = (path) => `${address}${path === '/' ? '' : path}`;
const safe = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function pages() {
    const postDate = (post) => post.updated || post.date;
    const newest = livePosts.length ? postDate(livePosts[0]) : undefined;
    return [
        { path: '/', lastmod: newest, changefreq: 'weekly', priority: 1 },
        { path: '/about', changefreq: 'monthly', priority: 0.9 },
        { path: '/work', changefreq: 'monthly', priority: 0.8 },
        ...projects.map((project) => ({ path: `/work/${project.id}`, changefreq: 'monthly', priority: 0.7, image: project.image })),
        { path: '/services', changefreq: 'monthly', priority: 0.8 },
        { path: '/blog', lastmod: newest, changefreq: 'weekly', priority: 0.7 },
        ...livePosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: postDate(post), changefreq: 'yearly', priority: 0.6, image: post.image })),
    ];
}

export function GET() {
    const entries = pages().map(({ path, lastmod, changefreq, priority, image }) => [
        '  <url>',
        `    <loc>${safe(url(path))}</loc>`,
        lastmod && `    <lastmod>${safe(lastmod)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        image && `    <image:image><image:loc>${safe(url(image))}</image:loc></image:image>`,
        '  </url>',
    ].filter(Boolean).join('\n'));

    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
        ...entries,
        '</urlset>',
        '',
    ].join('\n');

    return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}