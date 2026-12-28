'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { responsive } from '@/lib/images';

// Services as a scroll zoom. The section pins; for each service a project photo grows from a small
// card in the middle of the screen to full screen, with the service name in huge type over it.
// Then the next photo grows over the last one. Only the name, one line and a link show.
export default function ServiceZoom({ services }) {
    const box = useRef(null);
    const layers = useRef([]);
    const [active, setActive] = useState(0);
    const count = services.length;

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const section = box.current;
            if (!section) return;
            const rect = section.getBoundingClientRect();
            const run = rect.height - window.innerHeight;
            // 0 → count across the pinned scroll; each service gets one unit
            const g = Math.min(count, Math.max(0, (-rect.top / Math.max(1, run)) * count));
            layers.current.forEach((layer, i) => {
                if (!layer) return;
                // grow during the first 70% of its unit, then hold full screen.
                // The first card is already on screen as a small card, so the section never starts empty.
                const start = i === 0 ? 0.22 : 0;
                const t = Math.min(1, Math.max(start, start + ((g - i) / 0.7) * (1 - start)));
                layer.style.setProperty('--t', t.toFixed(4));
            });
            setActive(Math.min(count - 1, Math.floor(g)));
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

    // links to a service (like the index at the top of the page) land on that service's step
    useEffect(() => {
        const ids = services.map((service) => service.id);
        const onClick = (event) => {
            const link = event.target.closest('a[href^="#"]');
            if (!link) return;
            const index = ids.indexOf(link.getAttribute('href').slice(1));
            if (index < 0) return;
            event.preventDefault();
            const section = box.current;
            if (!section) return;
            const rect = section.getBoundingClientRect();
            const run = rect.height - window.innerHeight;
            const y = window.scrollY + rect.top + run * ((index + 0.85) / count);
            window.scrollTo({ top: y, behavior: 'smooth' });
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [services, count]);

    return (
        <section ref={box} className="zoom" aria-label="Services" style={{ '--n': count }}>
            <div className="zoom-pin">
                {services.map((service, index) => {
                    const project = service.example.label.split(',')[0];
                    return (
                        <article
                            key={service.id}
                            id={service.id}
                            ref={(el) => { layers.current[index] = el; }}
                            className={`zoom-layer ${index === active ? 'is-on' : ''}`}
                            style={{ zIndex: index + 1, '--shade': service.shade ?? 0.22 }}
                            aria-hidden={index !== active}
                        >
                            <div className="zoom-frame">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img {...responsive(service.photo)} src={service.photo} alt={`${project}, a website by Shreya Meshram`} loading={index === 0 ? 'eager' : 'lazy'} style={{ objectPosition: service.focus }} />
                            </div>
                            <div className="zoom-copy">
                                <span className="zoom-num">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                                <h2>{service.name}</h2>
                                <div className="zoom-low">
                                    <p>{service.text}</p>
                                    <p className="zoom-proof">
                                        <span>Seen in</span>
                                        <Link className="text-link" href={service.example.href} tabIndex={index === active ? 0 : -1}>{project}</Link>
                                    </p>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}