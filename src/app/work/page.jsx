import Link from 'next/link';
import Page from '@/components/Page';
import WorkRow from '@/components/WorkRow';
import { pageInfo, trail } from '@/lib/seo';
import { workPage } from '@/data/pages';

export const metadata = pageInfo({ title: workPage.title, description: workPage.description, path: '/work' });

export default function Work() {
  return (
    <Page title={<>Work <em>by Shreya Meshram</em></>} lead={workPage.lead} data={[trail(['Work', '/work'])]}>
      <WorkRow />

      {/* How every site is built for search. Plain words that also tell Google what this work is about. */}
      <section className="more" aria-labelledby="found-title">
        <h2 id="found-title">Built to be <em>found</em></h2>
        <ul>
          {workPage.search.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="more-next"><Link className="text-link" href="/services">See how I can help your website</Link></p>
      </section>
    </Page>
  );
}