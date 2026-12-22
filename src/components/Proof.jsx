import Link from 'next/link';
import { projects, websites } from '@/data/site';

// Results, in plain numbers. Only true facts go here.
const results = [
    {
        big: websites,
        title: 'Websites designed and built',
        text: 'From launch sites to full online stores, each one designed, coded and set up for search by me.',
    },
    {
        big: 'Top 3',
        title: 'On Google for a real client',
        text: 'ASMA (Advait Stock Market Academy) shows in the top 3 for "stock market classes in Nagpur".',
    },
    {
        big: String(projects.length),
        title: 'Live brands, start to finish',
        text: `${projects.map((p) => p.title).join(', ')}. Design, frontend and, for the stores, the backend too.`,
    },
];

export default function Proof() {
    return (
        <section id="proof" className="proof" aria-labelledby="proof-title">
            <h2 id="proof-title">
                Results, <em>not promises</em>
            </h2>
            <ul>
                {results.map((item) => (
                    <li key={item.title}>
                        <p className="proof-big">{item.big}</p>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </li>
                ))}
            </ul>
            <p className="page-next">
                <Link className="text-link" href="/work">See all my work</Link>
            </p>
        </section>
    );
}