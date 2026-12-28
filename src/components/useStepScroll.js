import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

const STEP = 0.8; // seconds for the page to glide from one stop to the next
const REST = 120; // milliseconds after arriving before the next scroll counts

// For a section with a few stops that must each be seen, however fast someone scrolls.
// One scroll = one stop. A fast or strong scroll still moves only one stop, so nothing is skipped.
// After the last stop (or before the first, going up) the next scroll moves the page on as usual.
// Keyboard and the scroll bar are left alone, so nobody can get stuck.
//
// `stops()` returns the scroll positions of the stops, top to bottom.
// `on()` says whether it should work right now (for example only on wide screens).
export default function useStepScroll(stops, on = () => true) {
    const lenis = useLenis();
    const smooth = useRef(null);
    const settings = useRef({ stops, on });

    useEffect(() => { smooth.current = lenis; }, [lenis]);
    useEffect(() => { settings.current = { stops, on }; });

    useEffect(() => {
        const html = document.documentElement;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let moving = false; // the page is gliding to a stop
        let target = 0; // the stop it is gliding to
        let startedAt = 0; // when the glide started
        let queued = 0; // a new scroll near the end of a glide: played as soon as it arrives
        let freeAt = 0; // from this moment a scroll counts again
        let doneAt = 0;
        let wheelAt = -Infinity;
        let wheelSize = 0;
        let handAt = -Infinity; // last time a wheel or finger moved the page
        let lastY = window.scrollY;
        let finger = null;

        const list = () => settings.current.stops();
        const active = () => !reduced && settings.current.on() && !html.hasAttribute('data-menu') && !html.hasAttribute('data-opening');
        const nearest = (all, y) => all.reduce((best, stop, i) => (Math.abs(stop - y) < Math.abs(all[best] - y) ? i : best), 0);
        const inside = (all, y) => y >= all[0] - 2 && y <= all[all.length - 1] + 2;
        const stop = (event) => { if (event.cancelable) event.preventDefault(); event.stopImmediatePropagation(); };

        let go = () => { };
        const arrived = () => {
            clearTimeout(doneAt);
            if (!moving) return;
            moving = false;
            freeAt = performance.now() + REST;
            const way = queued;
            queued = 0;
            const next = target + way;
            if (way && next >= 0 && next < list().length) go(next);
            else if (way) freeAt = 0; // past the last stop or before the first: the next scroll moves the page on
        };
        go = (i) => {
            const y = list()[i];
            target = i;
            startedAt = performance.now();
            queued = 0;
            moving = true;
            clearTimeout(doneAt);
            if (smooth.current) {
                const easing = (t) => -(Math.cos(Math.PI * t) - 1) / 2; // starts and ends gently
                smooth.current.scrollTo(y, { duration: STEP, easing, force: true, onComplete: arrived });
            } else {
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
            doneAt = setTimeout(arrived, STEP * 1000 + 150); // in case the glide is cut short
        };

        const onWheel = (event) => {
            if (!active() || event.ctrlKey || !event.deltaY) return;
            const now = performance.now();
            const size = Math.abs(event.deltaY);
            const gap = event.timeStamp - wheelAt;
            const before = wheelSize;
            wheelAt = event.timeStamp;
            wheelSize = size;
            handAt = now;
            const way = Math.sign(event.deltaY);
            // One scroll = one stop. What comes in early in the glide belongs to that same scroll
            // (the next clicks of a mouse wheel, or a trackpad still running out), so it is ignored.
            // A new scroll after a real pause, near the end of the glide, counts: it is played on arrival.
            if (moving) {
                stop(event);
                if (gap > 200 && now - startedAt > STEP * 1000 * 0.55) queued = way;
                return;
            }
            // After arriving, a trackpad keeps sending weaker and weaker events: that is not a new scroll.
            // A new scroll starts after a pause, or grows clearly stronger again.
            // A mouse wheel turned without stopping sends equal clicks: after a moment, they count again.
            const fresh = gap > 200 || (size > 20 && size > before * 1.6) || (size >= 50 && size === before && now - freeAt > 500);
            const all = list();
            const y = window.scrollY;
            const first = all[0];
            const last = all[all.length - 1];
            if (!inside(all, y)) {
                // Coming in: stop at the first stop (or the last, coming up), however strong the scroll
                const aim = (smooth.current ? smooth.current.targetScroll : y) + event.deltaY;
                if (way > 0 && y < first - 2 && aim >= first) { stop(event); go(0); }
                else if (way < 0 && y > last + 2 && aim <= last) { stop(event); go(all.length - 1); }
                return;
            }
            if (now < freeAt || !fresh) { stop(event); return; } // the last scroll still running out: it must not skip a stop
            const next = nearest(all, y) + way;
            if (next < 0 || next >= all.length) return; // past the last stop or before the first: scroll on
            stop(event);
            go(next);
        };

        const onTouchStart = (event) => {
            finger = event.touches.length === 1 ? { y: event.touches[0].clientY, done: false } : null;
        };
        const onTouchMove = (event) => {
            if (!finger || !active()) return;
            handAt = performance.now();
            const all = list();
            if (!inside(all, window.scrollY)) return;
            const moved = finger.y - event.touches[0].clientY;
            if (!moved) return;
            const way = Math.sign(moved);
            const next = nearest(all, window.scrollY) + way;
            if (!moving && !finger.done && (next < 0 || next >= all.length)) { finger = null; return; } // let the page go
            stop(event);
            if (moving || finger.done || Math.abs(moved) < 36 || performance.now() < freeAt) return;
            finger.done = true;
            go(next);
        };
        const onTouchEnd = () => { finger = null; };

        // Safety net: a flick that still glides past the first or last stop is brought back to it
        const onScroll = () => {
            const y = window.scrollY;
            const from = lastY;
            lastY = y;
            if (!active() || moving || performance.now() - handAt > 1500) return;
            const all = list();
            const first = all[0];
            const last = all[all.length - 1];
            if (from < first - 2 && y > first + 2) go(0);
            else if (from > last + 2 && y < last - 2) go(all.length - 1);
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
}