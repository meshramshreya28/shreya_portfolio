'use client';

import { useEffect } from 'react';

// The About hero: one pinned scene.
// First half: the portrait card grows to fill the screen (--g, 0 → 1) while the name behind it fades.
// Second half: the intro line lights up over the photo, word by word (--k on each word).
export default function AboutMotion() {
  useEffect(() => {
    const show = document.querySelector('.ab-show');
    const words = [...document.querySelectorAll('.ab-say i')];
    const journeyBox = document.querySelector('.ab-run');
    const track = document.querySelector('.ab-run-track');
    let frame = 0;


    const update = () => {
      frame = 0;
      // the journey slides sideways while its section is pinned (laptops only; phones stack it)
      if (journeyBox && track) {
        const box = journeyBox.getBoundingClientRect();
        const wide = window.innerWidth > 820;
        const t = wide ? Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight))) : 0;
        const room = Math.max(0, track.scrollWidth - track.clientWidth);
        track.style.transform = wide ? `translate3d(${(-t * room).toFixed(1)}px, 0, 0)` : '';
        journeyBox.style.setProperty('--t', t.toFixed(4));
      }
      if (!show) return;
      const box = show.getBoundingClientRect();
      const run = Math.max(1, box.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -box.top / run));
      const g = Math.min(1, p / 0.45);
      const r = Math.min(1, Math.max(0, (p - 0.5) / 0.42));
      show.style.setProperty('--g', g.toFixed(4));
      show.style.setProperty('--r', r.toFixed(4));
      const at = r * words.length;
      words.forEach((word, i) => word.style.setProperty('--k', Math.min(1, Math.max(0, at - i)).toFixed(3)));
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
  }, []);
  return null;
}