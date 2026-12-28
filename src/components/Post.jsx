import Link from 'next/link';
import Page from './Page';
import PostMotion from './PostMotion';
import NextNote from './NextNote';
import { address, day, trail } from '@/lib/seo';
import { anchor, livePosts, readTime } from '@/data/posts';
import { responsive } from '@/lib/images';

// One part of a post. Add parts in src/data/posts.js.
function Part({ part }) {
  if (part.heading) return <h2 id={anchor(part.heading)}>{part.heading}</h2>;
  if (part.list) return <ul>{part.list.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (part.link) return <p className="post-link"><Link className="text-link" href={part.link.href}>{part.link.label}</Link></p>;
  if (part.table) {
    const [head, ...rows] = part.table;
    return (
      <div className="post-table">
        <table>
          <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (part.image) {
    return (
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...responsive(part.image, '(max-width: 820px) 100vw, 70vw')} src={part.image} alt={part.alt} width={part.width} height={part.height} loading="lazy" />
        {part.caption && <figcaption>{part.caption}</figcaption>}
      </figure>
    );
  }
  return <p>{part.text}</p>;
}

export default function Post({ post }) {
  const path = `/blog/${post.slug}`;
  const index = livePosts.findIndex((item) => item.slug === post.slug);
  const next = livePosts.length > 1 ? livePosts[(index + 1) % livePosts.length] : null;
  const headings = post.parts.filter((part) => part.heading).map((part) => part.heading);
  const data = [
    {
      '@type': 'BlogPosting',
      '@id': `${address}${path}#post`,
      headline: post.title,
      description: post.description,
      image: `${address}${post.image}`,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      mainEntityOfPage: `${address}${path}`,
      author: { '@id': `${address}/#person` },
      publisher: { '@id': `${address}/#person` },
    },
    trail(['Blog', '/blog'], [post.title, path]),
  ];

  return (
    <Page title={post.title} lead={post.description} data={data} headClass="is-hero is-post">
      <PostMotion />
      <article className="post">
        <p className="post-meta">
          <span>{post.kind}</span>
          <span>{readTime(post)} min read</span>
          <time dateTime={post.date}>{day(post.date)}</time>
          <span>By <Link href="/about">Shreya Meshram</Link></span>
        </p>

        <figure className="post-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsive(post.image)} src={post.image} alt={post.imageAlt} width="1200" height="630" />
        </figure>

        <div className="post-layout">
          {headings.length > 1 && (
            <nav className="post-toc" aria-label="On this page">
              <p>On this page</p>
              <ol>
                {headings.map((heading) => (
                  <li key={heading}><a href={`#${anchor(heading)}`}>{heading}</a></li>
                ))}
              </ol>
            </nav>
          )}
          <div className="post-body">
            {post.parts.map((part, i) => <Part key={i} part={part} />)}
          </div>
        </div>
      </article>

      {next && (
        <NextNote href={`/blog/${next.slug}`} image={next.image}>
          <span className="post-next-copy">
            <small>Next note · {readTime(next)} min read</small>
            <strong>{next.title}</strong>
            <span className="text-link">Read it</span>
          </span>
        </NextNote>
      )}

      <p className="page-next">
        <Link className="text-link" href="/blog">All notes</Link>
        <Link className="text-link" href="/services">Work with me</Link>
      </p>
    </Page>
  );
}