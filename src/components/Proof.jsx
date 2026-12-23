import { clients } from '@/data/site';

function Logo({ client }) {
    const mark = client.logo ? (
        <span className="logos-mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={client.logo} alt={`${client.name} logo`} width={client.w} height="160" loading="lazy" style={{ '--h': client.h }} />
            {client.word && <span className="logos-word" aria-hidden="true">{client.word}</span>}
        </span>
    ) : (
        <span className={`logos-word ${client.serif ? 'is-serif' : ''}`}>{client.name}</span>
    );
    return client.url ? (
        <a href={client.url} target="_blank" rel="noopener" aria-label={`${client.name}, live website`}>{mark}</a>
    ) : (
        <span>{mark}</span>
    );
}

// Proof: client logos sliding slowly under one heading.
export default function Proof() {
    return (
        <section id="proof" className="results" aria-labelledby="results-title">
            <h2 id="results-title" className="results-label">
                Brands I have <em>designed and built</em> for
            </h2>

            <div className="logos">
                {/* The list runs twice so the slide loops without a gap. The copy is hidden from screen readers. */}
                <div className="logos-track">
                    {[0, 1].map((copy) => (
                        <ul key={copy} aria-hidden={copy === 1 || undefined}>
                            {clients.map((client) => (
                                <li key={client.name} inert={copy === 1}>
                                    <Logo client={client} />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    );
}