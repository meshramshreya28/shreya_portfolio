'use client';

import { useEffect, useRef, useState } from 'react';

// My name in huge letters at the very bottom of the footer.
// Hovering a letter turns it into a photo of a project. On touch screens there is no hover,
// so while the name is on screen the letters take turns showing their photo by themselves.
const letters = [
    { char: 'S', src: '/work/watch-wildfire.webp', alt: 'Watch Inc' },
    { char: 'H', src: '/work/suko-boardroom.webp', alt: 'ICW by SUKO' },
    { char: 'R', src: '/work/form6-dark.webp', alt: 'FORM6' },
    { char: 'E', src: '/work/asma-photo.webp', alt: 'ASMA' },
    { char: 'Y', src: '/work/watch-hush.webp', alt: 'Watch Inc' },
    { char: 'A', src: '/work/suko-after-hours.webp', alt: 'ICW by SUKO' },
];

export default function NameWall() {
    const box = useRef(null);
    const [auto, setAuto] = useState(-1);

    useEffect(() => {
        const touch = window.matchMedia('(hover: none)').matches;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!touch || still || !box.current) return undefined;
        let timer = 0;
        const watch = new IntersectionObserver(([entry]) => {
            clearInterval(timer);
            if (!entry.isIntersecting) { setAuto(-1); return; }
            timer = setInterval(() => setAuto((current) => (current + 1) % letters.length), 1400);
        }, { threshold: 0.4 });
        watch.observe(box.current);
        return () => { clearInterval(timer); watch.disconnect(); };
    }, []);

    return (
        <p ref={box} className="name-wall" aria-label="Shreya">
            {letters.map((letter, index) => (
                <span key={letter.char} className={index === auto ? 'is-on' : ''} aria-hidden="true">
                    {letter.char}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={letter.src} alt="" loading="lazy" />
                </span>
            ))}
        </p>
    );
}