import Link from 'next/link';
import { answers, site } from '@/data/site';

// Plain, readable facts. This is the part Google and recruiters use to learn who you are.
export default function Profile() {
  const [who, ...more] = answers;
  return (
    <section id="who" className="profile" aria-labelledby="who-title">
      <h2 id="who-title">
        Who is <em>{site.name}?</em>
      </h2>
      <p className="profile-lead">{who.answer}</p>
      <div className="profile-more">
        {more.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
      <p className="page-next">
        <Link className="text-link" href="/about">More about me</Link>
        <Link className="text-link" href="/blog">Read my case studies</Link>
      </p>
    </section>
  );
}
