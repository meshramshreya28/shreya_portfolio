import Link from 'next/link';
import Page from '@/components/Page';
import BlogStack from '@/components/BlogStack';
import { address, pageInfo, trail } from '@/lib/seo';
import { blogPage } from '@/data/pages';
import { livePosts } from '@/data/posts';

export const metadata = pageInfo({ title: blogPage.title, description: blogPage.description, path: '/blog' });

const data = [
  {
    '@type': 'Blog',
    '@id': `${address}/blog#blog`,
    url: `${address}/blog`,
    name: blogPage.title,
    description: blogPage.description,
    blogPost: livePosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${address}/blog/${post.slug}`,
      datePublished: post.date,
      image: `${address}${post.image}`,
    })),
  },
  trail(['Blog', '/blog']),
];

export default function Blog() {
  return (
    <Page
      title={<>Notes on <em>design, code and search</em></>}
      lead="The decisions behind the work: what I tried, what changed and what I learned building for the browser."
      data={data}
      headClass="is-hero"
    >
      <BlogStack posts={livePosts} />

      <section className="blog-after" aria-labelledby="blog-after-title">
        <div>
          <p className="post-meta"><span>After the scroll</span> Keep exploring</p>
          <h2 id="blog-after-title">Good work leaves <em>breadcrumbs</em></h2>
        </div>
        <div className="blog-after-links">
          <Link className="text-link" href="/work">See the work</Link>
          <Link className="text-link" href="/services">See the services</Link>
          <Link className="text-link" href="/#contact">Start a project</Link>
        </div>
      </section>
    </Page>
  );
}