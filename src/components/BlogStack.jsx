'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { day } from '@/lib/seo';

export default function BlogStack({ posts }) {
    const box = useRef(null);
    const cards = useRef([]);
    const [active, setActive] = useState(0);
    const count = posts.length;

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const section = box.current;
            if (!section) return;
            const run = Math.max(1, section.offsetHeight - window.innerHeight);
            const progress = Math.min(0.9999, Math.max(0, (window.scrollY - section.offsetTop) / run));
            const position = progress * count;
            setActive(Math.min(count - 1, Math.floor(position)));

            cards.current.forEach((card, index) => {
                if (!card) return;
                const distance = index - position;
                const y = distance > 0 ? distance * 110 : distance * 42;
                const x = distance < 0 ? distance * 18 : 0;
                const z = distance > 0 ? -distance * 130 : Math.max(-320, distance * 90);
                const scale = distance > 0 ? Math.max(0.78, 1 - distance * 0.045) : Math.max(0.88, 1 + distance * 0.01);
                const rotateX = window.innerWidth < 821 ? 0 : (distance > 0 ? -12 - distance * 1.5 : distance * -1.5);
                const rotateZ = distance > 0 ? distance * 0.5 : distance * -0.2;
                const opacity = distance < -2.5 ? 0 : Math.max(0.62, 1 - Math.max(0, distance - 2) * 0.12);
                card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
                card.style.opacity = opacity;
                card.style.zIndex = String(1000 - Math.round(Math.abs(distance) * 10));
            });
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
        <section ref={box} className="blog-stack" style={{ '--blog-count': count }} aria-label="Blog stories">
            <div className="blog-stack-stage">
                <div className="blog-stack-kicker">
                    <span>Scroll through the notes</span>
                    <strong>{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</strong>
                </div>
                <div className="blog-stack-cards">
                    {posts.map((post, index) => (
                        <Link
                            key={post.slug}
                            ref={(element) => { cards.current[index] = element; }}
                            href={`/blog/${post.slug}`}
                            className="blog-stack-card"
                            aria-label={`Read ${post.title}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.image} alt={post.imageAlt} width="1200" height="630" loading={index === 0 ? 'eager' : 'lazy'} />
                            <span className="blog-stack-shade" aria-hidden="true" />
                            <span className="blog-stack-card-no">{String(index + 1).padStart(2, '0')}</span>
                            <span className="blog-stack-copy">
                                <small>{post.kind} · {day(post.date)}</small>
                                <strong>{post.title}</strong>
                                <em>{post.description}</em>
                            </span>
                        </Link>
                    ))}
                </div>
                <p className="blog-stack-hint">Each card is a story. Keep scrolling.</p>
            </div>
        </section>
    );
}