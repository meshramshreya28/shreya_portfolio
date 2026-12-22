import Page from '@/components/Page';
import PostList from '@/components/PostList';
import { pageInfo, trail } from '@/lib/seo';
import { blogPage } from '@/data/pages';
import { livePosts } from '@/data/posts';

export const metadata = pageInfo({ title: blogPage.title, description: blogPage.description, path: '/blog' });

export default function Blog() {
  return (
    <Page title={<>Blog <em>and case studies</em></>} lead={blogPage.lead} data={[trail(['Blog', '/blog'])]}>
      <PostList posts={livePosts} />
    </Page>
  );
}
