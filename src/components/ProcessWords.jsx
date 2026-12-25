'use client';

import { useEffect, useRef, useState } from 'react';

// How a project works, as one line of huge words. The section pins while you scroll;
// each step lights up in turn and its description changes underneath.
export default function ProcessWords({ steps }) {
    const box = useRef(null);
    const pin = useRef(null);
    const [active, setActive] = useState(0);
    const [progress, setProgress] = useState(0);
    const count = steps.length;

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            // works for both layouts: full-screen pin on laptops, a short pin under the top bar on phones
            const section = box.current;
            const pinned = pin.current;
            if (!section || !pinned) return;
            const rect = section.getBoundingClientRect();
            const stick = parseFloat(getComputedStyle(pinned).top) || 0;
            const run = rect.height - pinned.offsetHeight;
            const p = Math.min(0.9999, Math.max(0, (stick - rect.top) / Math.max(1, run)));
            setProgress(p);
            setActive(Math.floor(p * count));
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
    }, [count]);

    return (
        <section ref={box} className="process" aria-labelledby="process-title" style={{ '--n': count }}>
            <div ref={pin} className="process-pin">
                <h2 id="process-title" className="process-label">How a project <em>works</em></h2>

                <ol className="process-words">
                    {steps.map((step, index) => (
                        <li key={step.title} className={index === active ? 'is-on' : index < active ? 'is-done' : ''}>
                            <h3>{step.title}</h3>
                        </li>
                    ))}
                </ol>

                <div className="process-foot">
                    {steps.map((step, index) => (
                        <div key={step.title} className={`process-step ${index === active ? 'is-on' : ''}`}>
                            <span>{String(index + 1).padStart(2, '0')}</span>
                            <div>
                                <strong className="process-step-title">{step.title}</strong>
                                <p>{step.text}</p>
                            </div>
                        </div>
                    ))}
                    <div className="process-bar" aria-hidden="true">
                        <i style={{ transform: `scaleX(${progress})` }} />
                    </div>
                </div>
            </div>
            {/* scroll room on phones: the pinned words stay put while this passes underneath */}
            <div className="process-room" aria-hidden="true" />
        </section>
    );
}
