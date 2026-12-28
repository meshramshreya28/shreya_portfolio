'use client';

import { useEffect, useRef, useState } from 'react';
import { Compare, Lines, Search } from './proofs';
import { skills, websites } from '@/data/site';

const clamp = (n) => Math.min(1, Math.max(0, n));
// Same rule as in globals.css: wide screens keep the window in one place
const LINES = 4.5; // seconds the lines stay before the real hand comes back
const CYCLE = LINES + 4.5;
const wide = '(min-width: 821px) and (orientation: landscape)';

export default function About() {
  const section = useRef(null);
  const count = useRef(null);
  const [typed, setTyped] = useState(1);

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