import Link from 'next/link';
import { answers, journey, site } from '@/data/site';
import { responsive } from '@/lib/images';

// Home page: who Shreya is, in one section. The photo sits on the left, facing the words.
// All the questions and answers stay on the page, so Google can read who she is.
export default function Me() {
    const [who, ...more] = answers;
    return (
        <section id="who" className="me" aria-labelledby="me-title">
            {/* The photo stays in place while the words on the right scroll past */}
            <div className="me-side">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="me-photo" {...responsive('/about/shreya-meshram-dark.webp', '(max-width: 820px) 100vw, 700px')} src="/about/shreya-meshram-dark.webp" alt={`${site.name}, UI/UX Tech Lead at Bizleap, Nagpur`} width="920" height="941" loading="lazy" />
            </div>
            <div className="me-text">
                <h2 id="me-title">Who is <em>{site.name}?</em></h2>
                <p className="me-lead">{who.answer}</p>
                <p className="me-quote">“I care about the small things people feel but never notice: a page that opens before you blink, and a button right where your thumb expects it.”</p>
                <ol className="me-path">
                    {journey.map((step) => (
                        <li key={step.title}>
                            <span>{step.when}</span>
                            <b>{step.title}</b>
                            <small>{step.place}</small>
                            {step.result && <em className="me-result">{step.result}</em>}
                        </li>
                    ))}
                </ol>
                <div className="me-more">
                    {more.map((item) => (
                        <div key={item.question}>
                            <h3>{item.question}</h3>
                            <p>{item.answer}</p>
                        </div>
                    ))}
                </div>
                <p className="me-links">
                    <Link className="text-link" href="/about">More about me</Link>
                    <Link className="text-link" href="/blog">Read my case studies</Link>
                    {site.resume && (
                        <a className="text-link" href={site.resume} target="_blank" rel="noopener">Download resume</a>
                    )}
                </p>
            </div>
        </section>
    );
}