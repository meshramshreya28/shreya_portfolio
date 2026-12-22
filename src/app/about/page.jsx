import Link from 'next/link';
import Page from '@/components/Page';
import Journey from '@/components/Journey';
import { address, pageInfo, trail } from '@/lib/seo';
import { aboutPage } from '@/data/pages';

export const metadata = pageInfo({ title: aboutPage.title, description: aboutPage.description, path: '/about' });

const data = [
  { '@type': 'ProfilePage', '@id': `${address}/about#page`, url: `${address}/about`, name: 'About Shreya Meshram', mainEntity: { '@id': `${address}/#person` } },
  trail(['About', '/about']),
];

export default function About() {
  return (
    <Page title={<>About <em>Shreya Meshram</em></>} lead={aboutPage.lead} data={data}>
      <section className="rows" aria-label="How I work">
        {aboutPage.parts.map((part) => (
          <div key={part.title} className="row">
            <h2>{part.title}</h2>
            <div className="prose">{part.text.map((text) => <p key={text}>{text}</p>)}</div>
          </div>
        ))}
      </section>
      <Journey />
      <p className="page-next">
        <Link className="button" href="/work">See my work</Link>
        <Link className="text-link" href="/services">What I can do for you</Link>
      </p>
    </Page>
  );
}
