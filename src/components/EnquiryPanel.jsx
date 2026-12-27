'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLenis } from 'lenis/react';
import ContactForm from './ContactForm';

// The enquiry slides in from the right when someone clicks "Let's talk" or "Start a project".
// It sits outside the page wrapper (a portal to <body>), so it is never clipped or moved by it.
export default function EnquiryPanel() {
    const [ready, setReady] = useState(false);
    const [open, setOpen] = useState(false);
    const lenis = useLenis();
    const panel = useRef(null);
    const back = useRef(null);

    useEffect(() => {
        setReady(true);
        const onOpen = () => {
            back.current = document.activeElement;
            setOpen(true);
        };
        window.addEventListener('open-enquiry', onOpen);
        return () => window.removeEventListener('open-enquiry', onOpen);
    }, []);

    // While open: the page behind stops scrolling, Escape closes, and focus moves into the panel
    useEffect(() => {
        if (!open) return undefined;
        lenis?.stop();
        document.documentElement.classList.add('is-enquiring');
        const first = setTimeout(() => panel.current?.querySelector('button, input')?.focus(), 350);
        const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => {
            clearTimeout(first);
            window.removeEventListener('keydown', onKey);
            document.documentElement.classList.remove('is-enquiring');
            lenis?.start();
            back.current?.focus?.();
        };
    }, [open, lenis]);

    if (!ready) return null;
    return createPortal(
        <div className={`ask ${open ? 'is-open' : ''}`} aria-hidden={!open}>
            <button type="button" className="ask-shade" tabIndex={-1} aria-label="Close" onClick={() => setOpen(false)} />
            <aside ref={panel} className="ask-panel" role="dialog" aria-modal="true" aria-label="Start a project" data-lenis-prevent inert={!open}>
                <div className="ask-head">
                    <p>Start a <em>project</em></p>
                    <button type="button" className="ask-close" onClick={() => setOpen(false)}>Close</button>
                </div>
                <ContactForm key={open ? 'open' : 'closed'} />
            </aside>
        </div>,
        document.body,
    );
}