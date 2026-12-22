'use client';

import { Fragment, useEffect, useRef } from 'react';

// The sentence lights up word by word as you scroll.
// "step" links a part of it to one of the three labels below.
const parts = [
    { text: 'One person carries your idea from first idea to first visitor.' },
    { text: 'I shape the design,', step: 0 },
    { text: 'write the code', step: 1 },
    { text: 'and plan how people will find it.', step: 2 },
];
const steps = [
    { name: 'Design', line: 'Clear layouts that feel obvious the first time.' },
    { name: 'Code', line: 'Fast Next.js builds that match the design.' },
    { name: 'Search', line: 'SEO planned in, so people can find it.' },
];
// These words glow cobalt as they light up.
const keys = ['design,', 'code', 'find'];

const words = parts.flatMap(({ text, step }) => text.split(' ').map((word) => ({ word, step, key: keys.includes(word) })));
const ranges = steps.map((_, step) => {
    const first = words.findIndex((item) => item.step === step);
    return [first, first + words.filter((item) => item.step === step).length];
});
const clamp = (value) => Math.min(1, Math.max(0, value));

export default function Statement() {
    const section = useRef(null);

    useEffect(() => {
        const root = section.current;
        const spans = [...root.querySelectorAll('.say span')];
        const lines = [...root.querySelectorAll('.say-steps li')];
        const count = root.querySelector('.say-count b');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;

        const update = () => {
            frame = 0;
            const travel = Math.max(1, root.offsetHeight - window.innerHeight);
            const progress = reduced ? 1 : clamp((-root.getBoundingClientRect().top / travel + 0.12) / 0.92);
            const at = progress * (words.length + 2); // how many words are lit
            spans.forEach((span, i) => span.style.setProperty('--on', clamp((at - i) / 2).toFixed(3)));
            lines.forEach((line, i) => {
                const [first, last] = ranges[i];
                line.style.setProperty('--on', clamp((at - first) / (last - first)).toFixed(3));
            });
            root.style.setProperty('--progress', progress.toFixed(4));
            const current = lines.reduce((n, line, i) => (Number(line.style.getPropertyValue('--on')) > 0.5 ? i + 1 : n), 0);
            if (count) count.textContent = String(Math.max(1, current)).padStart(2, '0');
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return (
        <section className="statement" ref={section} aria-label="How I work">
            <div className="statement-stage">
                <div className="say-top">
                    <p className="say-label">How I work</p>
                    <p className="say-count" aria-hidden="true"><b>01</b> / 03</p>
                </div>
                <p className="say">
                    {words.map(({ word, key }, i) => (
                        <Fragment key={`${word}-${i}`}>
                            <span className={key ? 'say-key' : undefined}>{word}</span>
                            {' '}
                        </Fragment>
                    ))}
                </p>
                <ul className="say-steps">
                    {steps.map((step, i) => (
                        <li key={step.name}>
                            <span className="say-num">{String(i + 1).padStart(2, '0')}</span>
                            <strong>{step.name}</strong>
                            <p>{step.line}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}