// Opens a blog post: the card's picture grows from where it sits until it fills the screen,
// the post loads underneath, then the picture fades away. Same feeling as opening a project.
import { setResponsive } from './images';

const TIME = 1000;
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)';
let cover = null;

const remove = () => {
    if (!cover) return;
    const leaving = cover;
    cover = null;
    leaving.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: 'ease', fill: 'both' })
        .finished.then(() => leaving.remove(), () => leaving.remove());
    document.documentElement.removeAttribute('data-opening');
};

// src: the picture, from: the box it sits in now (getBoundingClientRect), path: where to go, go: changes the page.
export function openNote(src, from, path, go) {
    if (cover) return;
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }

    cover = document.createElement('div');
    cover.className = 'note-open';
    const image = new Image();
    setResponsive(image, src);
    image.alt = '';
    cover.append(image);
    ['wheel', 'touchmove'].forEach((name) => cover.addEventListener(name, (event) => { event.preventDefault(); event.stopPropagation(); }, { passive: false }));

    const start = () => {
        if (!cover) return;
        document.body.append(cover);
        document.documentElement.setAttribute('data-opening', '');
        const how = { duration: TIME, easing: EASE, fill: 'both' };
        // The picture keeps object-fit: cover the whole way, so it never stretches
        image.animate([
            { top: `${from.top}px`, left: `${from.left}px`, width: `${from.width}px`, height: `${from.height}px`, borderRadius: '6px' },
            { top: '0px', left: '0px', width: '100vw', height: '100svh', borderRadius: '0px' },
        ], how);
        cover.animate([{ backgroundColor: 'rgb(0 0 0 / 0)' }, { backgroundColor: 'rgb(0 0 0 / 0)', offset: 0.3 }, { backgroundColor: 'rgb(0 0 0 / 1)', offset: 0.62 }, { backgroundColor: 'rgb(0 0 0 / 1)' }], how);
        setTimeout(go, TIME * 0.7);
        // Fade away once the post is on screen, and never stay longer than a few seconds
        const began = performance.now();
        const wait = () => {
            if (!cover) return;
            const there = window.location.pathname === path;
            if ((there && performance.now() - began > TIME + 150) || performance.now() - began > 5000) { remove(); return; }
            setTimeout(wait, 60);
        };
        setTimeout(wait, TIME);
    };
    // The picture has to be ready first, or it would grow empty for a moment
    image.decode().then(start, () => { cover = null; go(); });
}