import Link from 'next/link';
import Page from '@/components/Page';
import { address, day, pageInfo, trail } from '@/lib/seo';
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
    const [featured, ...archive] = livePosts;

    return (
        <Page title={<>Blog <em>and case studies</em></>} lead={blogPage.lead} data={data}>
            {featured && (
                <section className="blog-index" aria-labelledby="featured-post-title">
                    <div className="blog-index-head">
                        <p className="post-meta"><span>01</span> Featured case study</p>
                        <p>Notes from design, code and search</p>
                    </div>

                    <article className="blog-feature">
                        <Link className="blog-feature-media" href={`/blog/${featured.slug}`} aria-label={`Read ${featured.title}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={featured.image} alt={featured.imageAlt} width="1200" height="630" fetchPriority="high" />
                            <span>Read case study <i aria-hidden="true">↗</i></span>
                        </Link>
                        <div className="blog-feature-copy">
                            <p className="post-meta">{featured.kind}, <time dateTime={featured.date}>{day(featured.date)}</time></p>
                            <h2 id="featured-post-title">{featured.title}</h2>
                            <p>{featured.description}</p>
                            <Link className="text-link" href={`/blog/${featured.slug}`}>Open the full story</Link>
                        </div>
                    </article>
                </section>
            )}

            {archive.length > 0 && (
                <section className="blog-archive" aria-labelledby="archive-title">
                    <div className="blog-archive-head">
                        <h2 id="archive-title">More <em>notes</em></h2>
                        <p>{String(archive.length).padStart(2, '0')} articles</p>
                    </div>
                    <ul className="posts">
                        {archive.map((post) => (
                            <li key={post.slug}>
                                <Link href={`/blog/${post.slug}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={post.image} alt="" width="1200" height="630" loading="lazy" />
                                    <div>
                                        <p className="post-meta">{post.kind}, <time dateTime={post.date}>{day(post.date)}</time></p>
                                        <h3>{post.title}</h3>
                                        <p>{post.description}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </Page>
    );
}