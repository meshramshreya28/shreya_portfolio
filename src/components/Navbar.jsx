'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import Logo from './Logo';
import MenuClock from './MenuClock';
import { navLinks, site } from '@/data/site';
import { livePosts } from '@/data/posts';
import { responsive } from '@/lib/images';

// Each link shows its own picture: public/menu/home.webp, about.webp and so on.
// Contact shows a live clock instead (MenuClock.jsx), and Blog also shows the newest title.
const picture = (link) => `/menu/${link.label.toLowerCase()}.webp`;

// The shortcuts beside the Menu button. They fold away while scrolling down.
const quickLinks = navLinks.filter((link) => ['/about', '/work', '/services'].includes(link.href));

// This picture runs to the edges of the screen. The others are shown whole.
const full = ['Home'];

const MOVE = 1000; // how long the menu takes to close, in milliseconds (see "Full screen menu" in globals.css)

// The top bar and the full screen menu. It lives in layout.jsx, so it stays
// in place while pages change and the menu can sweep away over the new page.
export default function Navbar() {
  const path = usePathname();
  const lenis = useLenis();
  const button = useRef(null);
  const scroller = useRef(null);
  const timer = useRef(0);
  const leaving = useRef(false);
  const [open, setOpen] = useState(false);
  const [folded, setFolded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false); // pictures load only when the menu is about to open
  const [pointed, setPointed] = useState(null);

  const here = navLinks.findIndex((link) => link.href === path || (link.href !== '/' && path.startsWith(`${link.href}/`)));
  const shown = pointed ?? Math.max(here, 0);

  // The page is one big sheet (.sheet in layout.jsx) that tilts and slides down when the menu opens.
  // It has to turn around the middle of the screen, wherever the visitor has scrolled to.
  const pin = () => {
    const sheet = document.querySelector('.sheet');
    sheet.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
  };

  // Move the page to the right place while the menu still covers it.
  const settle = (target) => {
    const sheet = document.querySelector('.sheet');
    sheet.style.transition = 'none';
    sheet.style.transform = 'none';
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    pin();
    sheet.style.transform = '';
    sheet.getBoundingClientRect(); // apply now, before the movement is switched back on
    sheet.style.transition = '';
  };

  const onLink = (event, href) => {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const samePage = href.startsWith('#') || href === path;
    if (!samePage) {
      leaving.current = true; // the menu waits until the new page is there
      return;
    }
    event.preventDefault();
    settle(href.startsWith('#') ? document.querySelector(href) : null);
    setOpen(false);
  };

  // A new page is there: start it at the top, then let the menu go.
  useEffect(() => {
    if (path !== '/') document.documentElement.setAttribute('data-seen', ''); // no logo screen later
    if (leaving.current) settle(null);
    leaving.current = false;
    const close = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(close);
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { scroller.current = lenis; }, [lenis]);

  // Fetch the pictures once the page has settled, so the menu opens without waiting.
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const wait = setTimeout(() => setReady(true), 4000);
    return () => clearTimeout(wait);
  }, []);

  // While the menu is open, the page behind it cannot scroll or be reached with the keyboard.
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const sheet = document.querySelector('.sheet');
    clearTimeout(timer.current);
    pin();
    root.dataset.menu = 'open';
    sheet.inert = true;
    scroller.current?.stop();

    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      sheet.inert = false;
      root.dataset.menu = 'closing';
      timer.current = setTimeout(() => {
        delete root.dataset.menu;
        scroller.current?.start();
        window.dispatchEvent(new Event('scroll')); // sections check their position again
      }, MOVE);
    };
  }, [open]);

  // Scrolling down folds the shortcuts into the Menu button, scrolling up brings them back.
  useEffect(() => {
    let turn = window.scrollY; // where the visitor last changed direction
    let down = true;
    const onScroll = () => {
      if (document.documentElement.dataset.menu) return;
      const y = window.scrollY;
      // The dark edge behind the bar. On large screens it waits until the tunnel has passed.
      const tunnel = window.innerWidth > 820 && document.querySelector('.tunnel');
      setScrolled(y > 40 && (!tunnel || tunnel.getBoundingClientRect().bottom < 160));
      // Project pages: no dark edge while a picture is behind the bar, only while words pass under it
      const onPicture = [...document.querySelectorAll('.story-hero > img, .story-screen img, .choices-screen, .story-pair img, .story-next img')].some((picture) => {
        const box = picture.getBoundingClientRect();
        return box.top < 70 && box.bottom > 24;
      });
      document.documentElement.toggleAttribute('data-picture', onPicture);
      // Inside the Work section scrolling changes projects, so the shortcuts stay away
      if (document.documentElement.hasAttribute('data-work')) { setFolded(true); down = true; turn = y; return; }
      if (y < 80) { setFolded(false); turn = y; return; }
      if (down ? y > turn : y < turn) turn = y; // still going the same way
      if (down && turn - y > 30) { down = false; turn = y; setFolded(false); }
      else if (!down && y - turn > 30) { down = true; turn = y; }
      if (down) setFolded(true);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggle = () => {
    setReady(true);
    setPointed(null);
    setOpen(!open);
  };

  return (
    <header className={`${open ? 'menu-open' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <Link href="/" className="nav-logo" aria-label={`${site.name}, home`} onClick={(event) => onLink(event, '/')}>
        <Logo />
        <span>Shreya</span>
      </Link>

      <div className="nav">
        <button
          ref={button}
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={toggle}
          onPointerEnter={() => { setReady(true); document.documentElement.dataset.ready = ''; }}
          onPointerLeave={() => { delete document.documentElement.dataset.ready; }}
          onFocus={() => setReady(true)}
        >
          <i aria-hidden="true" />
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`nav-quick ${folded ? 'is-folded' : ''}`} aria-label="Quick links">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={navLinks[here] === link ? 'page' : undefined}>
              <span><b data-label={link.label}>{link.label}</b></span>
            </Link>
          ))}
        </nav>
        <a
          className="nav-talk"
          href="#contact"
          onClick={(event) => {
            // opens the enquiry panel; with the menu open it closes the menu first
            if (open) { onLink(event, '#contact'); return; }
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            window.dispatchEvent(new Event('open-enquiry'));
          }}
        >
          <span><b data-label="Let's talk">Let&apos;s talk</b></span>
        </a>
      </div>

      <div className="menu-light" aria-hidden="true" />
      <div id="menu" className="menu" data-lenis-prevent>
        <div className="menu-inner">
          <div className="menu-pictures" aria-hidden="true">
            {ready && navLinks.map((link, i) => (
              <div key={link.href} className={`menu-picture ${full.includes(link.label) ? 'is-full' : ''} ${i === shown ? 'is-shown' : ''}`}>
                {link.label === 'Contact'
                  ? <MenuClock running={open && i === shown} />
                  // eslint-disable-next-line @next/next/no-img-element
                  : <img {...responsive(picture(link))} src={picture(link)} alt="" />}
                {link.label === 'Blog' && livePosts[0] && (
                  <p className="menu-latest"><small>Latest case study</small>{livePosts[0].title}</p>
                )}
              </div>
            ))}
          </div>

          <nav className="menu-links" aria-label="Main">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ '--i': i }}
                className={i === shown ? 'is-shown' : undefined}
                aria-current={i === here ? 'page' : undefined}
                onPointerEnter={() => setPointed(i)}
                onFocus={() => setPointed(i)}
                onClick={(event) => onLink(event, link.href)}
              >
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <p className="menu-foot">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </p>
        </div>
      </div>
    </header>
  );
}