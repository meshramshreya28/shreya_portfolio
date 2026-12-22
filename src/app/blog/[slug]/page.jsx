import { notFound } from 'next/navigation';
import Post from '@/components/Post';
import { pageInfo } from '@/lib/seo';
import { livePosts } from '@/data/posts';

export const dynamicParams = false;
export const generateStaticParams = () => livePosts.map(({ slug }) => ({ slug }));

const find = async (params) => {
  const { slug } = await params;
  return livePosts.find((post) => post.slug === slug);
};

export async function generateMetadata({ params }) {
  const post = await find(params);
  if (!post) return {};
  const info = pageInfo({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  return { ...info, openGraph: { ...info.openGraph, type: 'article', publishedTime: post.date, images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }] } };
}

export default async function BlogPost({ params }) {
  const post = await find(params);
  if (!post) notFound();
  return <Post post={post} />;
}
