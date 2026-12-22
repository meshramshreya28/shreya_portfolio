import Link from 'next/link';
import Page from '@/components/Page';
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
    provider: { '@id': `${address}/#person` },
  })),
  trail(['Services', '/services']),
];

export default function Services() {
  return (
    <Page title={<>What I can <em>do for you</em></>} lead={servicesPage.lead} data={data}>
      <section className="rows" aria-label="Services">
        {servicesPage.services.map((service) => (
          <div key={service.id} id={service.id} className="row">
            <h2>{service.name}</h2>
            <div className="prose">
              <p>{service.text}</p>
              <h3>What you get</h3>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        ))}
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <h2 id="steps-title">How a project <em>goes</em></h2>
        <ol>
          {servicesPage.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="page-next">
        <a className="button" href="#contact">Tell me about your project</a>
        <Link className="text-link" href="/work">See my work first</Link>
      </p>
    </Page>
  );
}
