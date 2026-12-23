import Page from '@/components/Page';
import Proof from '@/components/Proof';
import ServiceZoom from '@/components/ServiceZoom';
import InView from '@/components/InView';
import ProcessWords from '@/components/ProcessWords';
import { site } from '@/data/site';
import { address, pageInfo, trail } from '@/lib/seo';
import { servicesPage } from '@/data/pages';

export const metadata = pageInfo({ title: servicesPage.title, description: servicesPage.description, path: '/services' });

const data = [
  ...servicesPage.services.map((service) => ({
    '@type': 'Service',
    '@id': `${address}/services#${service.id}`,
    name: service.name,
    description: service.text,
    serviceType: service.name,
    areaServed: 'Nagpur, India',
    provider: { '@id': `${address}/#person` },
  })),
  {
    '@type': 'FAQPage',
    '@id': `${address}/services#faq`,
    mainEntity: servicesPage.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
  trail(['Services', '/services']),
];

const number = (index) => String(index + 1).padStart(2, '0');

export default function Services() {
  return (
    <Page
      title={<>Design, code and SEO, <em>from one person</em></>}
      lead={servicesPage.lead}
      data={data}
      headClass="is-hero"
    >
      {/* What I do: each service's photo grows to full screen as you scroll */}
      <ServiceZoom services={servicesPage.services} />

      <Proof />

      {/* How a project works: one line of huge words, each step lights up as you scroll */}
      <ProcessWords steps={servicesPage.steps} />

      {/* Who it is for: three big rows */}
      <InView as="section" className="svc-for" aria-labelledby="svc-for-title">
        <h2 id="svc-for-title">Who it is <em>for</em></h2>
        <ul>
          {servicesPage.audience.map((item, index) => (
            <li key={item.title} style={{ '--k': index }}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </InView>

      {/* Questions clients ask: heading stays on the left while the answers scroll on the right */}
      <section className="svc-faq" aria-labelledby="svc-faq-title">
        <div className="svc-faq-head">
          <h2 id="svc-faq-title">Before we <em>begin</em></h2>
          <p>Straight answers to what clients ask me most.</p>
          <a className="text-link" href={`mailto:${site.email}?subject=A%20question`}>Ask me something else</a>
        </div>
        <div className="svc-faq-list">
          {servicesPage.faq.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>
                <span className="svc-faq-num">{number(index)}</span>
                <span className="svc-faq-q">{item.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </Page>
  );
}