'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { clientWork, projects } from '@/data/site';
import { stories } from '@/data/stories';
import { workPage } from '@/data/pages';
import { responsive } from '@/lib/images';

// Work page: a row of tall pictures that slides sideways, with a little parallax inside each picture.
// Click one and it grows to fill the screen while all the others shrink into a small strip at the bottom.
// Click another in the strip to switch, or Close to put everything back in the row.
const items = [
    ...projects.map((project) => ({ ...project, page: `/work/${project.id}`, image: stories[project.id].hero.src, focus: `${stories[project.id].hero.focus[0]}% ${stories[project.id].hero.focus[1]}%` })),
    // Client websites use a photo from their own website, not a screenshot
    ...[['rajwadi', '97% 50%'], ['asma', '50% 50%'], ['aiveeno', '82% 50%']].map(([id, focus]) => ({ ...clientWork.find((item) => item.id === id), image: `/work/${id}-photo.webp`, focus })),
];
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)';
const TIME = 1000;

export default function WorkRow() {
    const section = useRef(null);
    const track = useRef(null);
    const strip = useRef(null);
    const big = useRef(null);
    const count = useRef(null);
    const dialog = useRef(null);
    const closeButton = useRef(null);
    const previousFocus = useRef(null);
    const opening = useRef(false);
    const router = useRouter();
    const lenis = useLenis();
    const [open, setOpen] = useState(null); // index of the project shown full screen
    const [busy, setBusy] = useState(false);

    // Sliding sideways and the parallax inside each picture
    useEffect(() => {
        const row = track.current;
        const phone = () => window.innerWidth <= 820;
        const parallax = () => {
            if (!row.isConnected) return;
            const middle = window.innerWidth / 2;
            row.querySelectorAll('li').forEach((card) => {
                const box = card.getBoundingClientRect();
                const off = (box.left + box.width / 2 - middle) / window.innerWidth;
                card.querySelector('img').style.transform = `translate3d(${off * -34}%, 0, 0) scale(1.45)`;
            });
        };
        const move = () => {
            const box = section.current;
            if (!box || !row.isConnected) return; // the page is being left: nothing to move
            if (!phone()) {
                const room = box.offsetHeight - window.innerHeight;
                const done = Math.min(Math.max(-box.getBoundingClientRect().top / room, 0), 1);
                const set = row.scrollWidth / 3; // one copy of the six
                row.style.transform = `translate3d(${-set + window.innerWidth * 0.12 - done * set}px, 0, 0)`;
                // The number under the row follows the picture nearest the middle
                const middle = window.innerWidth / 2;
                let near = 0;
                let best = Infinity;
                row.querySelectorAll('li').forEach((card, index) => {
                    const b = card.getBoundingClientRect();
                    const d = Math.abs(b.left + b.width / 2 - middle);
                    if (d < best) { best = d; near = index % items.length; }
                });
                if (count.current) count.current.textContent = String(near + 1).padStart(2, '0');
            } else row.style.transform = '';
            parallax();
        };
        const size = () => {
            if (!section.current) return;
            section.current.style.height = phone() ? '' : `${row.scrollWidth / 3 + window.innerHeight}px`;
            move();
        };
        size();
        window.addEventListener('scroll', move, { passive: true });
        window.addEventListener('resize', size);
        row.addEventListener('scroll', parallax, { passive: true }); // phones swipe the row itself
        return () => { window.removeEventListener('scroll', move); window.removeEventListener('resize', size); row.removeEventListener('scroll', parallax); };
    }, []);

    // One card per project: the copy nearest the middle of the screen
    const cards = () => {
        const all = [...track.current.querySelectorAll('li')];
        const middle = window.innerWidth / 2;
        return items.map((_, index) => all.filter((card, n) => n % items.length === index)
            .sort((a, b) => Math.abs(a.getBoundingClientRect().left - middle) - Math.abs(b.getBoundingClientRect().left - middle))[0]);
    };
    // The big picture moves by its real size and place, so what you see inside always matches the card
    const place = (box) => ({ left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
    const full = () => ({ left: '0px', top: '0px', width: `${window.innerWidth}px`, height: `${window.innerHeight}px` });
    // Moves each strip picture so it starts exactly where its card is
    const fromCards = (reverse) => {
        const list = cards();
        const boxes = list.map((card) => card.getBoundingClientRect());
        const thumbs = [...strip.current.children];
        // The small pictures show exactly the same part of the photo as their cards (same zoom and parallax), so nothing jumps
        thumbs.forEach((thumb, index) => { thumb.querySelector('img').style.transform = list[index].querySelector('img').style.transform; });
        boxes.look = list.map((card) => card.querySelector('img').style.transform);
        thumbs.forEach((thumb, index) => {
            const end = thumb.getBoundingClientRect();
            const start = boxes[index];
            const dx = start.left - end.left;
            const dy = start.top - end.top;
            const sx = start.width / end.width;
            const sy = start.height / end.height;
            // Like the video: each card falls away in a curve, smaller and slightly turned, before it lines up in the strip
            const side = (index - (thumbs.length - 1) / 2) * 0.06 * window.innerWidth;
            const frames = [
                { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, offset: 0 },
                { transform: `translate(${dx * 0.7 + side}px, ${dy * 0.12}px) scale(${sx * 0.45}, ${sy * 0.45}) rotate(${(index % 2 ? 1 : -1) * 5}deg)`, offset: 0.45 }, // drops down first, then slides into place
                { transform: 'none', offset: 1 },
            ];
            thumb.animate(reverse ? frames.reverse().map((frame, n) => ({ ...frame, offset: [0, 0.55, 1][n] })) : frames, { duration: TIME, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both', delay: reverse ? (thumbs.length - index) * 30 : index * 45 });
        });
        return boxes;
    };

    // Open: the clicked card grows to the whole screen, the others fly down into the strip
    useEffect(() => {
        if (open === null || !busy || !opening.current) return; // only when opening, never while closing
        opening.current = false;
        lenis?.stop();
        const boxes = fromCards(false);
        big.current.animate([place(boxes[open]), full()], { duration: TIME, easing: EASE, fill: 'both' });
        big.current.querySelector('img').animate([{ transform: boxes.look[open] || 'none' }, { transform: 'none' }], { duration: TIME, easing: EASE, fill: 'both' });
        const done = setTimeout(() => {
            setBusy(false);
            requestAnimationFrame(() => closeButton.current?.focus());
        }, TIME);
        return () => clearTimeout(done);
    }, [open, busy]); // eslint-disable-line react-hooks/exhaustive-deps

    const show = (index) => {
        if (busy) return;
        previousFocus.current = document.activeElement;
        opening.current = true;
        setBusy(true);
        setOpen(index);
    };

    const close = () => {
        if (busy || open === null) return;
        setBusy(true);
        const boxes = fromCards(true);
        big.current.querySelector('img').animate([{ transform: 'none' }, { transform: boxes.look[open] || 'none' }], { duration: TIME, easing: EASE, fill: 'both' });
        const animation = big.current.animate([full(), place(boxes[open])], { duration: TIME, easing: EASE, fill: 'both' });
        animation.onfinish = () => {
            setOpen(null);
            setBusy(false);
            lenis?.start();
            requestAnimationFrame(() => previousFocus.current?.focus?.());
        };
    };

    useEffect(() => {
        if (open === null) return undefined;
        const sheet = document.querySelector('.sheet');
        sheet?.setAttribute('inert', '');
        const key = (event) => {
            if (event.key === 'Escape') {
                close();
                return;
            }
            if (event.key !== 'Tab' || !dialog.current) return;
            const focusable = [...dialog.current.querySelectorAll('button:not([disabled]), a[href]')]
                .filter((element) => !element.hasAttribute('inert') && element.offsetParent !== null);
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        window.addEventListener('keydown', key);
        return () => {
            window.removeEventListener('keydown', key);
            sheet?.removeAttribute('inert');
        };
    });

    const item = open !== null ? items[open] : null;

    return (
        <section ref={section} className={`photos${open !== null ? ' is-open' : ''}`} aria-label="Projects">
            <div className="photos-screen">
                {/* The title stays in view while the row slides; the real h1 is above, for Google */}
                <div className="photos-title" aria-hidden="true">
                    <p className="photos-heading">Work <em>by Shreya Meshram</em></p>
                    <p className="photos-lead">{workPage.lead}</p>
                </div>
                <ol ref={track} className="photos-row">
                    {[0, 1, 2].flatMap((copy) => items.map((project, index) => (
                        <li key={`${copy}-${project.id}`} aria-hidden={copy !== 1 || undefined}>
                            <button type="button" onClick={() => show(index)} aria-label={`Open ${project.title}`} tabIndex={copy === 1 ? 0 : -1}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img {...responsive(project.image, '340px')} src={project.image} alt={copy === 1 ? `${project.title} website` : ''} style={{ objectPosition: project.focus }} loading={copy === 1 ? 'eager' : 'lazy'} />
                            </button>
                            <span className="photos-name">{project.title}</span>
                        </li>
                    )))}
                </ol>
                <p className="photos-count"><span ref={count}>01</span> — {String(items.length).padStart(2, '0')}</p>
            </div>

            {/* Drawn straight into the page body: the page itself can be moved by the menu, which would carry a fixed layer with it */}
            {item && createPortal(
                <div ref={dialog} className="photos-open" role="dialog" aria-modal="true" aria-label={item.title}>
                    <div ref={big} className="photos-big">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img key={item.id} {...responsive(item.image)} src={item.image} alt="" style={{ objectPosition: item.focus }} />
                    </div>
                    <button ref={closeButton} type="button" className={`photos-close${busy ? '' : ' is-in'}`} onClick={close}>Close</button>
                    <div className={`photos-words${busy ? '' : ' is-in'}`}>
                        <h2>{item.title}</h2>
                        <div>
                            <p>{item.kind}</p>
                            {item.page
                                ? <button type="button" className="button" onClick={() => { lenis?.start(); router.push(item.page); }}>View case study</button>
                                : <a className="button" href={item.liveUrl} target="_blank" rel="noreferrer">Visit website</a>}
                        </div>
                    </div>
                    <ol ref={strip} className={`photos-strip${busy ? ' is-moving' : ''}`}>
                        {items.map((project, index) => (
                            <li key={project.id} className={index === open ? 'is-on' : ''}>
                                <button type="button" onClick={() => !busy && setOpen(index)} aria-label={`Show ${project.title}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img {...responsive(project.image, '52px')} src={project.image} alt="" style={{ objectPosition: project.focus }} />
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>,
                document.body,
            )}
        </section>
    );
}