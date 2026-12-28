'use client';

import { useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { responsive } from '@/lib/images';

// One full screen: the picture, its name and the row of names always fit together.
// Choosing a name slides its picture in with the slanted edge. The screen rests for a moment while scrolling.
export default function Choices({ title, text, items }) {
    const [[now, before], setShown] = useState([0, null]);
    const section = useRef(null);
    // On phones the names stand in rows, so all of them are visible
    const columns = items.length === 4 ? 4 : 3;
    const rows = Math.ceil(items.length / columns);
    const lenis = useLenis();

    const pick = (i) => {
        if (i !== now) setShown([i, now]);
        // If the screen is a little off, bring it into place
        const box = section.current.getBoundingClientRect();
        const off = box.top > 0 ? box.top : Math.min(0, box.bottom - window.innerHeight);
        if (Math.abs(off) < 2) return;
        const y = window.scrollY + off;
        if (lenis) lenis.scrollTo(y, { duration: 0.9 });
        else window.scrollTo({ top: y, behavior: 'smooth' });
    };

    return (
        <section className="choices" ref={section} aria-label={title}>
            <div className="choices-screen" style={{ '--columns': columns, '--rows': rows }}>
                {items.map((item, i) => (
                    <div key={item.name} className={`choices-picture ${i === now ? `is-on ${before === null ? '' : 'is-moving'}` : i === before ? 'is-before' : ''}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img {...responsive(item.src)} src={item.src} alt={`${item.name}${item.note ? `, ${item.note}` : ''}`} loading="lazy" style={{ objectPosition: item.focus }} />
                    </div>
                ))}
                <div className="choices-words">
                    <h2>{title}</h2>
                    <p>{text}</p>
                </div>
                <p className="choices-name" key={now} aria-live="polite"><span>{items[now].name}</span>{items[now].note && <small>{items[now].note}</small>}</p>
                <div className="choices-row">
                    {items.map((item, i) => (
                        <button key={item.name} type="button" aria-pressed={i === now} onClick={() => pick(i)}>{item.name}</button>
                    ))}
                </div>
            </div>
        </section>
    );
}