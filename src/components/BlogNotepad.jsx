'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { openNote } from '@/lib/openNote';
import { readTime } from '@/data/posts';
import { responsive } from '@/lib/images';

// The blog as a notepad. The section pins and the posts lie on top of each other like pages.
// As you scroll, the top page tips over its bottom edge and folds away, showing the next one,
// which rises up to take its place.

const pad = (n) => String(n).padStart(2, '0');

export default function BlogNotepad({ posts }) {
    const router = useRouter();
    // Opening a post: its picture grows to fill the screen (see src/lib/openNote.js)
    const openPost = (event, post) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // a new tab, if the visitor wants one
        const photo = event.currentTarget.closest('article')?.querySelector('.pad-photo');
        if (!photo) return;
        event.preventDefault();
        const path = `/blog/${post.slug}`;
        openNote(post.image, photo.getBoundingClientRect(), path, () => router.push(path));
    };
    const box = useRef(null);
    const pages = useRef([]);
    const pinBox = useRef(null);
    const [active, setActive] = useState(0);
    const count = posts.length;

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const section = box.current;
            if (!section || !pinBox.current) return;
            const pin = pinBox.current;
            const room = pin.nextElementSibling;
            const rect = section.getBoundingClientRect();
            // pages turn only while the pad is pinned, not while the heading scrolls past.
            // (a pinned element's own offsetTop moves, so measure from the empty space after it)
            const start = rect.top + room.offsetTop - pin.offsetHeight;
            const run = Math.max(1, room.offsetHeight);
            const g = Math.min(1, Math.max(0, -start / run)) * (count - 1);
            pages.current.forEach((page, i) => {
                if (!page) return;
                const d = g - i;
                let transform;
                let opacity = 1;
                if (d >= 0) {
                    // this page flips up off the pad: it lifts, its top tips toward you and it leaves upward
                    const f = Math.min(1, d);
                    transform = `translate3d(0, ${(-f * 120).toFixed(2)}%, 0) rotateX(${(-f * 62).toFixed(2)}deg)`;
                    opacity = f > 0.85 ? Math.max(0, 1 - (f - 0.85) / 0.15) : 1;
                } else {
                    // pages waiting underneath: only their bottom edges peek out below the top page
                    const w = Math.min(3, -d);
                    transform = `translate3d(0, ${(w * 14).toFixed(1)}px, 0) scale(${(1 - w * 0.035).toFixed(4)})`;
                    opacity = w > 2 ? Math.max(0, 3 - w) : 1;
                }
                page.style.transform = transform;
                page.style.opacity = opacity.toFixed(3);
                page.style.zIndex = String(count - i);
            });
            setActive(Math.min(count - 1, Math.round(g)));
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
        <section ref={box} className="pad" style={{ '--n': count }} aria-label="Blog posts">
            <div ref={pinBox} className="pad-pin">
                <div className="pad-stack">
                    {posts.map((post, index) => (
                        <article
                            key={post.slug}
                            ref={(el) => { pages.current[index] = el; }}
                            className={`pad-page tone-${index % 3} ${index === active ? 'is-on' : ''}`}
                        >
                            <div className="pad-copy">
                                <p className="pad-meta">
                                    <span>{post.kind} · {readTime(post)} min read</span>
                                    <span>({pad(index + 1)})</span>
                                </p>
                                <h3>
                                    <Link href={`/blog/${post.slug}`} tabIndex={index === active ? 0 : -1} onClick={(event) => openPost(event, post)} data-own-move>{post.title}</Link>
                                </h3>
                                <p className="pad-text">{post.description}</p>
                                <span className="pad-read text-link" aria-hidden="true">Read the note</span>
                            </div>
                            <div className="pad-photo">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img {...responsive(post.image)} src={post.image} alt={post.imageAlt || ''} width="1200" height="630" loading={index < 2 ? 'eager' : 'lazy'} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <div className="pad-room" aria-hidden="true" />
        </section>
    );
}