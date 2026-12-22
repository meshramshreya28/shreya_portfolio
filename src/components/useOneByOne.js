import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';

const REST = 600; // milliseconds before the next scroll counts
const ARRIVE = 200; // the same, right after the section has filled the screen
const NEAR = 0.35; // closer than this part of the screen, the section fills the screen by itself
const SWIPE = 36; // pixels a finger has to move

// For a section that stays on screen while its items change.
// One scroll or one swipe moves exactly one item, however soft or strong it is.
// After the last item (or before the first) the page scrolls on as usual.
export default function useOneByOne(section, count) {
    const [active, setActive] = useState(0);
    const lenis = useLenis();
    const smooth = useRef(null);

    useEffect(() => { smooth.current = lenis; }, [lenis]);

    useEffect(() => {
        const root = section.current;
        const html = document.documentElement;
        let index = 0;
        let side = null; // where the page is: 'before', 'inside' or 'after' the section
        let movedAt = -Infinity; // last time an item changed
        let freeAt = 0; // from this moment a scroll counts again
        let gliding = false; // the section is filling the screen by itself
        let glideEnd = 0;
        let waiting = 0; // a scroll made a moment too early: -1 or 1. It is played as soon as possible
        let waitEnd = 0;
        let still = 0;
        let lastY = window.scrollY;
        let speed = 0; // pixels per millisecond
        let speedAt = 0;
        let heading = 1; // the way the page last moved: 1 is down, -1 is up
        let wheelAt = -Infinity; // last wheel event
        let wheelSize = 0;
        let handAt = -Infinity; // last time a wheel or finger moved the page
        let finger = null;
        let held = false; // a strong scroll has just arrived here and is still running out
        let settle = 0;

        const place = () => {
            const top = Math.round(root.getBoundingClientRect().top + window.scrollY);
            return { top, travel: root.offsetHeight - window.innerHeight };
        };
        const inside = () => {
            const { top, travel } = place();
            return window.scrollY >= top - 1 && window.scrollY <= top + travel + 1;
        };
        const show = (next) => { index = next; setActive(next); };

        // The section is pinned, so this jump cannot be seen. It only keeps the scroll bar in step.
        const jump = (next) => {
            const { top, travel } = place();
            const y = top + Math.round((travel * next) / (count - 1));
            if (smooth.current) smooth.current.scrollTo(y, { immediate: true, force: true });
            else window.scrollTo({ top: y, behavior: 'instant' });
            movedAt = performance.now();
            freeAt = movedAt + REST;
            show(next);
        };
        // Play a scroll that came too early
        const later = (way) => {
            waiting = way;
            clearTimeout(waitEnd);
            waitEnd = setTimeout(() => {
                const step = waiting;
                waiting = 0;
                if (step && !paused() && inside() && canMove(step)) jump(index + step);
            }, Math.max(0, freeAt - performance.now()));
        };
        const arrive = () => {
            clearTimeout(glideEnd);
            gliding = false;
            held = false;
            side = 'inside';
            jump(index);
            freeAt = performance.now() + ARRIVE;
            if (waiting) later(waiting);
        };
        // Finish the last bit of the way, so the section never stops half on the screen
        const glide = (next) => {
            const { top, travel } = place();
            const y = next ? top + travel : top;
            gliding = true;
            waiting = 0;
            show(next);
            const way = y - window.scrollY;
            const time = 750 + 650 * Math.min(1, Math.abs(way) / window.innerHeight);
            // It starts at the speed the page already has and slows down softly, so there is no jerk
            const push = performance.now() - speedAt < 80 && way ? Math.min(2.4, Math.max(0, (speed * time) / way)) : 0;
            const easing = (t) => push * t * (1 - t) ** 2 + t * t * (3 - 2 * t);
            if (smooth.current) smooth.current.scrollTo(y, { duration: time / 1000, easing, force: true });
            else window.scrollTo({ top: y, behavior: 'smooth' });
            clearTimeout(glideEnd);
            glideEnd = setTimeout(arrive, smooth.current ? time + 40 : 620);
        };
        // Which end of the section a scroll is about to reach: 0, the last item, or null
        const reaching = (y, way) => {
            const { top, travel } = place();
            const near = window.innerHeight * NEAR;
            if (way > 0 && window.scrollY < top - 1 && y > top - near) return 0;
            if (way < 0 && window.scrollY > top + travel + 1 && y < top + travel + near) return count - 1;
            return null;
        };
        const paused = () => html.hasAttribute('data-menu') || html.hasAttribute('data-opening');
        const canMove = (way) => index + way >= 0 && index + way < count;

        const onWheel = (event) => {
            const now = performance.now();
            const at = event.timeStamp;
            handAt = now;
            if (event.ctrlKey || paused() || !event.deltaY) return;
            const size = Math.abs(event.deltaY);
            const gap = at - wheelAt;
            const before = wheelSize;
            wheelAt = at;
            wheelSize = size;
            const stop = () => { event.preventDefault(); event.stopImmediatePropagation(); };
            if (gliding) {
                stop();
                if (gap > 160) waiting = Math.sign(event.deltaY);
                return;
            }
            if (!inside()) {
                const from = smooth.current ? smooth.current.targetScroll : window.scrollY;
                const next = reaching(from + event.deltaY, Math.sign(event.deltaY));
                if (next !== null) { stop(); glide(next); }
                return;
            }

            // A trackpad keeps sending weaker and weaker events after the fingers stop. Those are not a new scroll.
            const fresh = gap > 160 || (size > 12 && size > before * 1.4) || (size >= 50 && size === before && now - movedAt > 1000);
            const way = Math.sign(event.deltaY);
            const ready = now >= freeAt && fresh;
            if (ready && !canMove(way)) return;

            stop();
            if (ready) { held = false; jump(index + way); } else if (gap > 160 && now < freeAt) later(way);
        };

        const onTouchStart = (event) => {
            if (inside()) held = false;
            finger = event.touches.length === 1 ? { y: event.touches[0].clientY, held: false, done: false } : null;
        };
        const onTouchMove = (event) => {
            handAt = performance.now();
            if (!finger || paused() || !inside()) return;
            const moved = finger.y - event.touches[0].clientY;
            if (!moved) return;
            if (!finger.held && !canMove(Math.sign(moved)) && performance.now() >= freeAt) {
                finger = null; // first or last project: let the page scroll
                return;
            }
            finger.held = true;
            if (event.cancelable) event.preventDefault();
            event.stopImmediatePropagation();
            if (gliding || finger.done || Math.abs(moved) < SWIPE || !canMove(Math.sign(moved)) || performance.now() < freeAt) return;
            finger.done = true;
            jump(index + Math.sign(moved));
        };

        // After a refresh: wait until the browser is back where it was, then show that project straight away, without playing the change
        const wake = () => {
            if (!html.hasAttribute('data-still')) return;
            clearTimeout(still);
            still = setTimeout(() => {
                if (inside()) { jump(index); freeAt = 0; }
                requestAnimationFrame(() => requestAnimationFrame(() => html.removeAttribute('data-still')));
            }, 120);
        };

        const onTouchEnd = () => { finger = null; onScroll(); };

        const onScroll = () => {
            const { top, travel } = place();
            const y = window.scrollY;
            const clock = performance.now();
            if (y !== lastY) {
                heading = Math.sign(y - lastY);
                speed = speed * 0.4 + ((y - lastY) / Math.max(8, clock - speedAt)) * 0.6;
                speedAt = clock;
            }
            lastY = y;
            const way = heading;
            const now = y < top - 1 ? 'before' : y > top + travel + 1 ? 'after' : 'inside';
            const came = side;
            side = now;
            clearTimeout(settle);
            wake();

            // The menu bar drops its dark fade while this section is behind it
            html.toggleAttribute('data-work', y > top - 90 && y < top + travel + window.innerHeight - 90);

            if (gliding) return;
            if (performance.now() - handAt < 1500) {
                // A strong scroll must not run through the section: it always stops at the first project (or the last, from below)
                const first = came === 'before' && now !== 'before';
                const last = came === 'after' && now !== 'after';
                if (first || last) {
                    held = true;
                    if (finger) finger.done = true;
                    show(first ? 0 : count - 1);
                }
            }
            if (held) {
                if (now !== 'inside') { side = 'inside'; jump(index); }
                settle = setTimeout(() => { if (held) arrive(); }, 100);
                return;
            }
            // On phones: when the finger is off and the page comes to rest close by, go the last bit
            if (now !== 'inside' && !(smooth.current && window.matchMedia('(pointer: fine)').matches) && reaching(y, way) !== null && performance.now() - handAt < 2500) {
                settle = setTimeout(() => { if (!finger && !paused()) glide(reaching(y, way) ?? index); }, 120);
            }
            // Keyboard, scroll bar and links
            const next = Math.round(Math.min(1, Math.max(0, (y - top) / Math.max(1, travel))) * (count - 1));
            if (next !== index && performance.now() - movedAt > 120) show(next);
        };

        // Also when someone comes back from a project page: that project is simply there
        html.setAttribute('data-still', '');
        onScroll();
        window.addEventListener('wheel', onWheel, { passive: false, capture: true });
        window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
        window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
        window.addEventListener('touchend', onTouchEnd, { passive: true });
        window.addEventListener('touchcancel', onTouchEnd, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            clearTimeout(settle);
            clearTimeout(glideEnd);
            clearTimeout(waitEnd);
            clearTimeout(still);
            html.removeAttribute('data-work');
            window.removeEventListener('wheel', onWheel, { capture: true });
            window.removeEventListener('touchstart', onTouchStart, { capture: true });
            window.removeEventListener('touchmove', onTouchMove, { capture: true });
            window.removeEventListener('touchend', onTouchEnd);
            window.removeEventListener('touchcancel', onTouchEnd);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [section, count]);

    return active;
}