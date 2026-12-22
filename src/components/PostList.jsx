import Link from 'next/link';
import { day } from '@/lib/seo';

export default function PostList({ posts }) {
  return (
    <ul className="posts">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt="" width="1200" height="630" loading="lazy" />
            <div>
              <p className="post-meta">{post.kind}, <time dateTime={post.date}>{day(post.date)}</time></p>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
