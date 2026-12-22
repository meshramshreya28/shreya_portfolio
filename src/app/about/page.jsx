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
      {/* Photo and quick facts */}
      <section className="intro" aria-label="Shreya Meshram at a glance">
        <figure className="intro-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/about/shreya-meshram.webp" alt="Shreya Meshram, UI/UX Tech Lead at Bizleap, Nagpur" width="1086" height="1448" />
        </figure>
        <div className="intro-text">
          <p className="intro-hello">Hi, I am Shreya.</p>
          <p className="intro-line">{aboutPage.intro}</p>
          <dl className="intro-facts">
            {aboutPage.facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How I work: four short steps */}
      <section className="ways" aria-labelledby="ways-title">
        <div className="ways-head">
          <h2 id="ways-title">How I <em>work</em></h2>
          <p>{aboutPage.why}</p>
        </div>
        <ol>
          {aboutPage.steps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Journey />

      {/* Tools */}
      <section className="tools" aria-labelledby="tools-title">
        <h2 id="tools-title">What I <em>use</em></h2>
        <ul>
          {aboutPage.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>

      {/* The contact section follows straight after, so here just the next places to go */}
      <p className="page-next">
        <Link className="button" href="/work">See my work</Link>
        <Link className="text-link" href="/services">What I can do for you</Link>
      </p>
    </Page>
  );
}