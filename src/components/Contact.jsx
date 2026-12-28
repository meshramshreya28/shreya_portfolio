'use client';

import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { site } from '@/data/site';
import { responsive } from '@/lib/images';

export default function Contact({ line: withLine = true }) {
  const [message, setMessage] = useState('');
  const line = useRef(null);

  // The big line moves sideways as you scroll.
  useEffect(() => {
    const text = line.current; // kept here, so it still exists while the page is changing
    if (!text) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = text.parentElement.getBoundingClientRect();
      // Slides while the line crosses the middle of the screen, so the whole sentence can be read.
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (vh * 0.7)));
      text.style.setProperty('--slide', p.toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage('Email copied ✓');
    } catch {
      setMessage(`Copy it by hand: ${site.email}`);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <>
      {withLine && (
        <div className="slide" aria-hidden="true">
          <p ref={line}>
            Shreya Meshram, <em>design and code</em> that <em>Google</em> finds
          </p>
        </div>
      )}
      <footer id="contact" className="contact">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="contact-bloom" {...responsive('/silk/bloom.jpg')} src="/silk/bloom.jpg" alt="" loading="lazy" width="1672" height="941" />

        <div className="contact-main">
          <h2>
            Let&apos;s build something <em>people find</em>
          </h2>
          {/* on laptops a click copies the address (mail apps there are often not set up);
              on phones it opens the mail app as usual */}
          <a
            className="contact-email"
            href={`mailto:${site.email}`}
            onClick={(event) => {
              if (window.matchMedia('(hover: none)').matches) return;
              event.preventDefault();
              copy();
            }}
          >
            {site.email}
          </a>

          <div className="contact-row">
            <button type="button" className="button is-light" onClick={() => window.dispatchEvent(new Event('open-enquiry'))}>Start a project</button>
            {site.linkedin && <a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            <a className="text-link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            {site.resume && <a className="text-link" href={site.resume} target="_blank" rel="noreferrer">Resume</a>}
            <span role="status" className="contact-status">{message}</span>
          </div>
        </div>

        <div className="contact-end">
          <Logo className="contact-logo" />
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a className="text-link" href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}