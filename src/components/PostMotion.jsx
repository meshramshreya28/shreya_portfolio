'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// The moving parts of a blog post: the reading line at the top of the screen,
// the cover photo opening to full width, and the "On this page" list following along.
export default function PostMotion() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        setReady(true);
        const root = document.documentElement;
        const cover = document.querySelector('.post-cover');
        const body = document.querySelector('.post-body');
        const heads = [...document.querySelectorAll('.post-body h2[id]')];
        const links = [...document.querySelectorAll('.post-toc a')];
        let frame = 0;

        const update = () => {
            frame = 0;
            const vh = window.innerHeight;
            if (cover) {
                const box = cover.getBoundingClientRect();
                const open = Math.min(1, Math.max(0, (vh - box.top) / (vh * 0.9)));
                cover.style.setProperty('--open', open.toFixed(4));
            }
            if (body) {
                const box = body.getBoundingClientRect();
                const read = Math.min(1, Math.max(0, (vh * 0.4 - box.top) / Math.max(1, box.height - vh * 0.4)));
                root.style.setProperty('--read', read.toFixed(4));
            }
            let current = -1;
            heads.forEach((head, i) => { if (head.getBoundingClientRect().top < vh * 0.35) current = i; });
            links.forEach((link, i) => link.classList.toggle('is-on', i === current));
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

        // Smooth scroll can block normal anchor jumps, so the list scrolls to the heading itself
        const onClick = (event) => {
            const link = event.target.closest('.post-toc a');
            if (!link) return;
            const target = document.getElementById(link.getAttribute('href').slice(1));
            if (!target) return;
            event.preventDefault();
            window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - 110, behavior: 'smooth' });
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        document.addEventListener('click', onClick);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            document.removeEventListener('click', onClick);
            root.style.removeProperty('--read');
        };
    }, []);

    // The line is fixed to the screen, so it lives outside the page wrapper
    return ready ? createPortal(<div className="post-progress" aria-hidden="true" />, document.body) : null;
}