import { journey } from '@/data/site';

export default function Journey() {
  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <h2 id="journey-title">
        From intern to <em>Tech Lead</em>
      </h2>
      <ol>
        {journey.map((step) => (
          <li key={step.title}>
            <p className="journey-when">{step.when}</p>
            <div>
              <h3>{step.title}</h3>
              <p className="journey-place">{step.place}</p>
            </div>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
