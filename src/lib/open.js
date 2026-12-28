// Opens a project: the small window grows until it fills the screen, and the project page appears underneath it.
// The picture lives outside the pages, so it stays while the page changes.
import { projects } from '@/data/site';
import { stories } from '@/data/stories';
import { setResponsive } from './images';

const TIME = 1050;
let cover = null;
let readyAt = 0;

const remove = () => {
    cover?.remove();
    cover = null;
    document.documentElement.removeAttribute('data-opening');
};

// `part` is the part of the big picture that the clicked picture shows: [left, top, width], as parts of the whole.
export function openProject(id, from, go, part) {
    const { hero } = stories[id];
    const crop = part || hero.crop;
    if (cover) return;
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }

    cover = document.createElement('div');
    cover.className = 'opening';
    const box = document.createElement('div');
    const image = new Image();
    setResponsive(image, hero.src);
    image.alt = '';
    image.style.objectPosition = `${hero.focus[0]}% ${hero.focus[1]}%`;
    // The name comes with the picture, so it never has to wait for the page
    const project = projects.find((item) => item.id === id);
    const title = document.createElement('div');
    title.className = 'story-title';
    const words = document.createElement('div');
    [['b', project.title], ['p', project.kind]].forEach(([tag, text]) => {
        const line = document.createElement(tag);
        const span = document.createElement('span');
        span.textContent = text;
        line.append(span);
        words.append(line);
    });
    title.append(words);
    box.append(image, title);
    cover.append(box);
    ['wheel', 'touchmove'].forEach((name) => cover.addEventListener(name, (event) => { event.preventDefault(); event.stopPropagation(); }, { passive: false }));

    const start = () => {
        if (!cover) return;
        document.body.append(cover);
        document.documentElement.setAttribute('data-opening', '');
        const full = box.getBoundingClientRect();
        const { width, height } = image.getBoundingClientRect(); // on phones the picture ends above the name
        const [w, h] = hero.size;
        // Where the whole picture lies when it fills the screen (the same as object-fit: cover)
        const fullWidth = Math.max(width, (height * w) / h);
        const fullHeight = (fullWidth * h) / w;
        const left = ((width - fullWidth) * hero.focus[0]) / 100;
        const top = ((height - fullHeight) * hero.focus[1]) / 100;
        // Where it has to start, so the window shows exactly the same part
        const scale = from.width / (crop[2] * fullWidth);
        const x = from.left - left - scale * crop[0] * fullWidth;
        const y = from.top - top - scale * crop[1] * fullHeight;

        readyAt = performance.now() + TIME + 900;
        const how = { duration: TIME, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'both' };
        // The picture can reach past the box while it is small, so it is drawn at its full size
        image.style.cssText = `left:${left}px;top:${top}px;width:${fullWidth}px;height:${fullHeight}px`;
        image.animate([
            { transform: `translate(${x}px, ${y}px) scale(${scale})` },
            { transform: 'none' },
        ], how);
        box.animate([
            { clipPath: `inset(${from.top}px ${full.width - from.right}px ${full.height - from.bottom}px ${from.left}px)` },
            { clipPath: 'inset(0px 0px 0px 0px)' },
        ], how);
        cover.animate([{ backgroundColor: 'rgb(0 0 0 / 0)' }, { backgroundColor: 'rgb(0 0 0 / 0)', offset: 0.3 }, { backgroundColor: 'rgb(0 0 0 / 1)', offset: 0.62 }, { backgroundColor: 'rgb(0 0 0 / 1)' }], how);
        setTimeout(go, TIME * 0.7); // everything behind the picture is black by now
        setTimeout(remove, TIME + 6000); // never stays, even if the page does not load
    };
    // The big picture has to be ready first, or the window would be empty for a moment
    image.decode().then(start, () => { cover = null; go(); });
}

// The project page calls this when its own picture is there. The cover stays until the window has grown
// and the name has risen, then the page underneath looks exactly the same.
export function opened() {
    if (cover) setTimeout(remove, Math.max(40, readyAt - performance.now()));
}

// Fetch the big picture early, so a click reacts straight away.
export function prepare(id) {
    const image = new Image();
    setResponsive(image, stories[id].hero.src);
}