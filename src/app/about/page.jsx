import Link from 'next/link';
import Page from '@/components/Page';
import AboutMotion from '@/components/AboutMotion';
import { address, pageInfo, trail } from '@/lib/seo';
import { aboutPage } from '@/data/pages';
import { journey } from '@/data/site';

export const metadata = pageInfo({ title: aboutPage.title, description: aboutPage.description, path: '/about' });

const data = [
  { '@type': 'ProfilePage', '@id': `${address}/about#page`, url: `${address}/about`, name: 'About Shreya Meshram', mainEntity: { '@id': `${address}/#person` } },
  trail(['About', '/about']),
];

export default function About() {
  return (
    <Page data={data} bare>
      <AboutMotion />

      {/* Hero: my name huge behind a portrait card. Scrolling grows the card to full screen,
          then my intro line lights up word by word over the photo. */}
      <section className="ab-show" aria-labelledby="ab-name">
        <div className="ab-show-pin">
          <div className="ab-show-name">
            <h1 id="ab-name">Shreya <em>Meshram</em></h1>
          </div>
          <p className="ab-side ab-side-left"><span>UI/UX Tech Lead</span> at Bizleap</p>
          <p className="ab-side ab-side-right"><span>Nagpur, India</span> Design, code and SEO</p>
          <figure className="ab-show-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ab-photo-card" src="/about/shreya-meshram.webp" alt="Shreya Meshram, UI/UX Tech Lead at Bizleap, Nagpur" width="1086" height="1448" />
            {/* as the card grows, the photo fades into the cut-out version, so she ends up on the dark page */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ab-photo-cut" src="/about/shreya-meshram-cutout.webp" alt="" width="1086" height="1448" aria-hidden="true" />
          </figure>
          <p className="ab-say">
            {aboutPage.intro.split(' ').map((word, i) => <i key={i}>{word} </i>)}
          </p>
        </div>
      </section>

      {/* How I work: sticky heading, steps scrolling beside it */}
      <section className="ab-ways" aria-labelledby="ab-ways-title">
        <div className="ab-ways-head">
          <h2 id="ab-ways-title">How I <em>work</em></h2>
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

      {/* Journey: the section pins and the three steps slide past sideways as you scroll down */}
      <section className="ab-run" aria-labelledby="ab-journey-title">
        <div className="ab-run-pin">
          <div className="ab-run-head">
            <h2 id="ab-journey-title">From intern to <em>Tech Lead</em></h2>
            <p>{aboutPage.off}</p>
          </div>
          <div className="ab-run-bar" aria-hidden="true"><span /></div>
          <ol className="ab-run-track">
            {journey.map((step) => (
              <li key={step.title}>
                <p className="ab-run-when">{step.when}</p>
                <h3>{step.title}</h3>
                <p className="ab-run-place">{step.place}</p>
                <p className="ab-run-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Off screen: one quiet line */}
      <section className="ab-off" aria-label="Off screen">
        <p>{aboutPage.offScreen}</p>
      </section>

      {/* Technical expertise: names sliding past, then four disciplines */}
      <section className="ab-tools" aria-labelledby="ab-tools-title">
        <h2 id="ab-tools-title">Technical <em>expertise</em></h2>
        {/* two rows sliding in opposite directions */}
        <div className="ab-tools-strip" aria-hidden="true">
          {[aboutPage.toolGroups.slice(0, 2), aboutPage.toolGroups.slice(2)].map((groups, row) => (
            <div key={row} className={`ab-tools-track ${row === 1 ? 'is-back' : ''}`}>
              {[0, 1, 2, 3].map((copy) => (
                <ul key={copy}>
                  {groups.flatMap((group) => group.tools).map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              ))}
            </div>
          ))}
        </div>
        <ul className="ab-tools-list">
          {aboutPage.toolGroups.flatMap((group) => group.tools).map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>

      <p className="page-next">
        <Link className="button" href="/work">See my work</Link>
        <Link className="text-link" href="/services">What I can do for you</Link>
      </p>
    </Page>
  );
}