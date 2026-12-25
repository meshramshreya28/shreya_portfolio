import Link from 'next/link';
import Page from './Page';
import PostList from './PostList';
import { address, day, trail } from '@/lib/seo';
import { livePosts } from '@/data/posts';

// One part of a post. Add parts in src/data/posts.js.
function Part({ part }) {
  if (part.heading) return <h2>{part.heading}</h2>;
  if (part.list) return <ul>{part.list.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (part.link) return <p><Link className="text-link" href={part.link.href}>{part.link.label}</Link></p>;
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
        <img src={part.image} alt={part.alt} width={part.width} height={part.height} loading="lazy" />
        {part.caption && <figcaption>{part.caption}</figcaption>}
      </figure>
    );
  }
  return <p>{part.text}</p>;
}

export default function Post({ post }) {
  const path = `/blog/${post.slug}`;
  const others = livePosts.filter((item) => item.slug !== post.slug).slice(0, 2);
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
    <Page title={post.title} lead={post.description} data={data}>
      <article className="post">
        <p className="post-meta">
          By <Link href="/about">Shreya Meshram</Link>, <time dateTime={post.date}>{day(post.date)}</time>
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="post-cover" src={post.image} alt={post.imageAlt} width="1200" height="630" />
        <div className="post-body">
          {post.parts.map((part, i) => <Part key={i} part={part} />)}
        </div>
      </article>
      {others.length > 0 && (
        <section className="post-more" aria-label="More to read">
          <PostList posts={others} />
        </section>
      )}
      <p className="page-next">
        <Link className="text-link" href="/blog">All posts</Link>
        <Link className="text-link" href="/services">Work with me</Link>
      </p>
    </Page>
  );
}