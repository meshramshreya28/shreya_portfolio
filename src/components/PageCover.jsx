'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname, useRouter } from 'next/navigation';
import Logo from './Logo';

// Page transition: a black cover rises with the SM logo and the name of the page you are going to,
// the new page loads underneath, then the cover lifts away. Kept short (well under a second),
// so it reads as a signature, not a wait. It does not run for links on the same page,
// for links to other sites, for Back and Forward, or when animation is turned off.
const names = { '/': 'Home', '/about': 'About', '/work': 'Work', '/services': 'Services', '/blog': 'Blog' };
const nameOf = (path) => names[path] || (path.startsWith('/work/') ? 'Case study' : path.startsWith('/blog/') ? 'Note' : '');

const IN = 420; // ms for the cover to rise

export default function PageCover() {
    const router = useRouter();
    const path = usePathname();
    const [ready, setReady] = useState(false);
    const [state, setState] = useState('idle'); // idle | in | out
    const [label, setLabel] = useState('');
    const going = useRef(null);
    const safety = useRef(0);

    useEffect(() => {
        setReady(true);
        const onClick = (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const link = event.target.closest('a[href]');
            if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
            if (link.hasAttribute('data-own-move')) return; // project links open with their own growing picture
            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname) return; // same page, maybe a #section
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            event.preventDefault();
            going.current = url.pathname;
            setLabel(nameOf(url.pathname));
            setState('in');
            setTimeout(() => router.push(url.pathname + url.search + url.hash), IN);
            // never leave the cover on screen if something goes wrong
            clearTimeout(safety.current);
            safety.current = setTimeout(() => setState('out'), 4000);
        };
        // capture, so this runs before Next.js handles the link
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, [router]);

    // The new page is there: lift the cover
    useEffect(() => {
        if (!going.current || path !== going.current) return undefined;
        going.current = null;
        clearTimeout(safety.current);
        const lift = setTimeout(() => setState('out'), 140);
        return () => clearTimeout(lift);
    }, [path]);

    useEffect(() => {
        if (state !== 'out') return undefined;
        const done = setTimeout(() => setState('idle'), 700);
        return () => clearTimeout(done);
    }, [state]);

    if (!ready) return null;
    return createPortal(
        <div className={`cover is-${state}`} aria-hidden="true">
            <div className="cover-inner">
                <Logo className="cover-logo" />
                {label && <span className="cover-label">{label}</span>}
            </div>
        </div>,
        document.body,
    );
}