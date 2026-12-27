import Page from '@/components/Page';
import BlogNotepad from '@/components/BlogNotepad';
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
      lead="The decisions behind my work: what I tried, what changed and what I learned."
      data={data}
      headClass="is-hero"
    >
      <BlogNotepad posts={livePosts} />
    </Page>
  );
}