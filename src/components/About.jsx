'use client';

import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { Compare, Lines, Search } from './proofs';
import { skills, websites } from '@/data/site';

const clamp = (n) => Math.min(1, Math.max(0, n));
// Same rule as in globals.css: wide screens keep the window in one place
const LINES = 4.5; // seconds the lines stay before the real hand comes back
const CYCLE = LINES + 4.5;
const wide = '(min-width: 821px) and (orientation: landscape)';
const STEP = 1; // seconds for the page to move from one skill to the next
const REST = 450; // milliseconds after arriving before the next scroll counts

export default function About() {
  const section = useRef(null);
  const count = useRef(null);
  const [typed, setTyped] = useState(1);
  const lenis = useLenis();
  const smooth = useRef(null);

  useEffect(() => { smooth.current = lenis; }, [lenis]);

  // Wide screens: the three skills come one after another, however fast someone scrolls.
  // The page stops at Design, then each scroll or swipe moves exactly one skill
  // (Design, Code, Search). After Search (or before Design, going up) the page scrolls on as usual.
  // Phones and upright screens show the skills one under the other, so they scroll normally.
  useEffect(() => {
    const root = section.current;
    const html = document.documentElement;
    const layout = window.matchMedia(wide);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let moving = false; // the page is gliding to a skill
    let freeAt = 0; // from this moment a scroll counts again
    let doneAt = 0;
    let queued = 0; // a scroll made while gliding: played once the glide ends
    let wheelAt = -Infinity;
    let wheelSize = 0;
    let handAt = -Infinity; // last time a wheel or finger moved the page
    let lastY = window.scrollY;
    let finger = null;

    // The scroll position where each word rests in the middle, next to its window
    const stops = () => [...root.querySelectorAll('.skill-text')].map((text) => {
      const cell = text.parentElement;
      const top = cell.getBoundingClientRect().top + window.scrollY;
      const middle = window.innerHeight / 2 - text.offsetHeight / 2 + 14; // same as --middle in the CSS
      return Math.round(top - middle + (cell.offsetHeight - text.offsetHeight) / 2);
    });
    const nearest = (list, y) => list.reduce((best, stop, i) => (Math.abs(stop - y) < Math.abs(list[best] - y) ? i : best), 0);
    const on = () => layout.matches && !reduced && !html.hasAttribute('data-menu') && !html.hasAttribute('data-opening');
    const stop = (event) => { if (event.cancelable) event.preventDefault(); event.stopImmediatePropagation(); };

    const arrived = () => {
      clearTimeout(doneAt);
      moving = false;
      freeAt = performance.now() + REST;
      const step = queued;
      queued = 0;
      if (step) setTimeout(() => move(step), REST);
    };
    const go = (i) => {
      const y = stops()[i];
      moving = true;
      queued = 0;
      clearTimeout(doneAt);
      if (smooth.current) {
        smooth.current.scrollTo(y, { duration: STEP, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), force: true, onComplete: arrived });
      } else {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      doneAt = setTimeout(arrived, STEP * 1000 + 150); // in case the glide is cut short
    };
    // One step from where the page is now; null when that leaves the section
    const move = (way) => {
      const list = stops();
      const next = nearest(list, window.scrollY) + way;
      if (next < 0 || next >= list.length) return false;
      go(next);
      return true;
    };
    const inside = (list, y) => y >= list[0] - 2 && y <= list[list.length - 1] + 2;

    const onWheel = (event) => {
      if (!on() || event.ctrlKey || !event.deltaY) return;
      const now = performance.now();
      handAt = now;
      const size = Math.abs(event.deltaY);
      const gap = event.timeStamp - wheelAt;
      const before = wheelSize;
      wheelAt = event.timeStamp;
      wheelSize = size;
      const way = Math.sign(event.deltaY);
      // A trackpad keeps sending weaker and weaker events after the fingers stop. Those are not a new scroll.
      // A mouse wheel turned without stopping sends equal clicks: after a moment, they count again.
      const fresh = gap > 160 || (size > 12 && size > before * 1.4) || (size >= 50 && size === before && now - freeAt > 600);
      if (moving) {
        stop(event);
        if (gap > 160) queued = way;
        return;
      }
      const list = stops();
      const y = window.scrollY;
      if (!inside(list, y)) {
        // Coming in: stop at the first skill (or the last, coming up), however strong the scroll
        const target = (smooth.current ? smooth.current.targetScroll : y) + event.deltaY;
        const first = list[0];
        const last = list[list.length - 1];
        if (way > 0 && y < first - 2 && target >= first) { stop(event); go(0); }
        else if (way < 0 && y > last + 2 && target <= last) { stop(event); go(list.length - 1); }
        return;
      }
      if (now < freeAt || !fresh) { stop(event); return; } // still running out: it must not skip a skill
      const next = nearest(list, y) + way;
      if (next < 0 || next >= list.length) return; // past Search or before Design: scroll on
      stop(event);
      go(next);
    };

    const onTouchStart = (event) => {
      finger = event.touches.length === 1 ? { y: event.touches[0].clientY, done: false } : null;
    };
    const onTouchMove = (event) => {
      if (!finger || !on()) return;
      handAt = performance.now();
      const list = stops();
      if (!inside(list, window.scrollY)) return;
      const moved = finger.y - event.touches[0].clientY;
      const way = Math.sign(moved);
      const next = nearest(list, window.scrollY) + way;
      if (!moving && !finger.done && (next < 0 || next >= list.length)) { finger = null; return; } // let the page go
      stop(event);
      if (moving || finger.done || Math.abs(moved) < 36 || performance.now() < freeAt) return;
      finger.done = true;
      go(next);
    };
    const onTouchEnd = () => { finger = null; };

    // Safety net for a fast flick or a phone-like glide that still runs past the first or last skill
    const onScroll = () => {
      const y = window.scrollY;
      const from = lastY;
      lastY = y;
      if (!on() || moving || performance.now() - handAt > 1500) return;
      const list = stops();
      const first = list[0];
      const last = list[list.length - 1];
      if (from < first - 2 && y > first + 2) go(0);
      else if (from > last + 2 && y < last - 2) go(list.length - 1);
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(doneAt);
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchstart', onTouchStart, { capture: true });
      window.removeEventListener('touchmove', onTouchMove, { capture: true });
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const rows = [...section.current.querySelectorAll('.skill')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = rows.map(() => 0); // 0: waiting, a time: playing, -1: finished
    const fixed = window.matchMedia(wide);
    let active = null; // which word is on; -1 on narrow screens, where every window has its own place
    const ahead = rows.map(() => 0); // seconds to skip, when the opening has already been seen
    let frame = 0;

    // Scrolling only starts a window. From there it plays to the end by itself,
    // so nothing is ever left half open when someone stops.
    const show = (i, open, wipe) => {
      const soft = wipe * wipe * (3 - 2 * wipe);
      rows[i].style.setProperty('--open', (1 - (1 - open) ** 3).toFixed(4));
      // The first one stops just before the end, so its edge stays in view to be dragged
      rows[i].style.setProperty('--wipe', (i === 0 ? soft * 0.84 : soft).toFixed(4));
      if (i === 2) setTyped(Math.round(wipe * 40) / 40);
    };
    const isOn = (i) => {
      if (fixed.matches) return i === active;
      const box = rows[i].lastElementChild.getBoundingClientRect();
      return box.bottom > 0 && box.top < window.innerHeight;
    };
    const play = (stamp) => {
      let busy = false;
      rows.forEach((row, i) => {
        if (started[i] <= 0) return;
        // On wide screens the second and third window slide in over the one before, so they start open
        const over = fixed.matches && i > 0;
        const t = (stamp - started[i]) / 1000 + ahead[i] + (over ? [0, 0.15, 0.5][i] : 0);
        show(i, over ? 1 : clamp(t / 0.95), clamp((t - 0.75) / 1.5));
        if (t <= 2.3) { busy = true; return; }
        if (i !== 1 || !isOn(i)) { started[i] = -1; show(i, 1, 1); return; }
        // Code: the lines stay for a while, the real hand comes back for a moment, then the lines again.
        // It waits while the mouse is on the window, because then the visitor is playing with the lines.
        let turn = (t - 2.3) % CYCLE;
        if (turn < LINES && rows[i].lastElementChild.matches(':hover')) { started[i] = stamp; ahead[i] = 2.3; turn = 0; }
        show(i, 1, turn < LINES ? 1 : Math.max(clamp(1 - (turn - LINES) / 1.5), clamp((turn - LINES - 3) / 1.5)));
        busy = true;
      });
      frame = busy ? requestAnimationFrame(play) : 0;
    };
    // After a refresh in the middle of the page, what was already on screen is simply there. It does not play again.
    const refreshed = document.documentElement.hasAttribute('data-still') && performance.now() < 8000;
    const first = refreshed ? performance.now() + 900 : 0;
    const start = (i, now) => {
      const seen = now < first;
      ahead[i] = seen ? 2.3 : 0;
      started[i] = now;
      if (seen) show(i, 1, 1);
    };
    const update = () => {
      const now = performance.now();
      if (fixed.matches) {
        // The word closest to the middle decides which window is on
        const middle = window.innerHeight / 2;
        const far = rows.map((row) => {
          const box = row.querySelector('.skill-text').getBoundingClientRect();
          return Math.abs(box.top + box.height / 2 - middle);
        });
        const next = far.indexOf(Math.min(...far));
        if (next !== active) {
          active = next;
          rows.forEach((row, i) => {
            row.classList.toggle('is-active', i === next);
            row.classList.toggle('is-later', i > next);
          });
        }
      } else if (active !== -1) {
        active = -1;
        rows.forEach((row) => row.classList.remove('is-active', 'is-later'));
      }
      rows.forEach((row, i) => {
        if (fixed.matches && i > 0) {
          if (reduced) return;
          if (started[i] === 0 && i <= active) start(i, now);
          else if (started[i] !== 0 && i > active) started[i] = 0; // covered again: ready to play once more
          return;
        }
        if (reduced) return;
        const box = row.lastElementChild.getBoundingClientRect();
        const screen = window.innerHeight;
        if (started[i] === 0 && box.top + box.height * 0.18 < screen) start(i, now);
        else if (started[i] !== 0 && box.top > screen * 1.05) {
          started[i] = 0; // back below the screen: ready to play again
          show(i, 0, 0);
        }
      });
      if (!reduced && started[1] === -1 && isOn(1)) { started[1] = now; ahead[1] = 2.3; } // back at Code: go on with the turns
      if (!frame && started.some((time) => time > 0)) frame = requestAnimationFrame(play);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) entry.target.classList.add('is-in');
    }, { threshold: 0.4 });
    observer.observe(count.current);

    rows.forEach((row, i) => { if (reduced) { started[i] = -1; show(i, 1, 1); } else show(i, 0, 0); });
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Pointing at the number rolls it again.
  const rollAgain = () => {
    const el = count.current;
    if (el.getAnimations({ subtree: true }).some((move) => move.playState === 'running')) return;
    el.classList.remove('is-in');
    el.getBoundingClientRect();
    el.classList.add('is-in');
  };

  return (
    <section id="about" className="about" ref={section} aria-label="What I do">
      <p className="about-count" ref={count} onPointerEnter={rollAgain}>
        <strong>
          {[...websites].map((sign, i) => (
            <span key={i} className="letter" data-letter={sign} style={{ '--n': i * 2.5 }}>{sign}</span>
          ))}
        </strong>
        <span>websites <em>made so far</em></span>
      </p>

      <div className="skills">
        {skills.map((skill, i) => (
          <div key={skill.name} className={`skill ${i === 0 ? 'is-active' : 'is-later'}`}>
            <div className="skill-words">
              <div className="skill-text">
                <h2>{skill.name}</h2>
                <p>{skill.line}</p>
                <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
            {i === 0 && <Compare />}
            {i === 1 && <Lines />}
            {i === 2 && <Search amount={typed} />}
          </div>
        ))}
      </div>
    </section>
  );
}