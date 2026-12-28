'use client';

import { Fragment, useEffect, useRef } from 'react';

// Every hand has two files in /public/hands:
//   ...-hand.webp  a few large pictures of the hand, from reaching to relaxed
//   ...-move.webp  a map of how each pixel moves from one picture to the next
// The graphics card uses the map to bend the hand, so it stays sharp at every moment.
// Phones get the ...-small.webp versions: the same pictures at a lower size, about half the download.
const COLUMNS = 4;
const SMALL_SCREEN = '(max-width: 820px)';
const SMALL = { cell: [800, 279], map: [400, 140] };
const name = 'Shreya Meshram';
const hands = [
  {
    name: 'human',
    side: -1,
    tip: { x: 939, y: 73 },
    cell: [1291, 451],
    map: [644, 225],
    stops: [0, 0.0513, 0.1086, 0.1655, 0.2123, 0.2645, 0.3264, 0.3591, 0.4264, 0.464, 0.5398, 0.593, 0.6676, 0.7421, 0.8107, 0.8742, 0.9606, 1],
  },
  {
    name: 'robot',
    side: 1,
    tip: { x: 38, y: 77 },
    cell: [1292, 451],
    map: [646, 225],
    stops: [0, 0.0637, 0.1499, 0.2067, 0.3424, 0.4182, 0.495, 0.5742, 0.6546, 0.7402, 0.8255, 0.9121, 1],
  },
];

const vertexCode = `#version 300 es
in vec2 corner;
uniform vec2 screen; // canvas size
uniform vec2 point;  // where the fingertip is on the screen
uniform vec2 tip;    // where the fingertip is in the picture
uniform vec2 turn;   // scale and angle, turning around the fingertip
uniform float side;  // -1 human (arm to the left), 1 robot (arm to the right)
out vec2 at;
void main() {
  // The arm is drawn a little longer than the picture, so its end never shows
  at = vec2(corner.x * 1.3 - (side < 0.0 ? 0.3 : 0.0), corner.y);
  vec2 local = (at * vec2(984.0, 344.0) - tip) * turn.x;
  float c = cos(turn.y);
  float s = sin(turn.y);
  vec2 p = (point + vec2(local.x * c - local.y * s, local.x * s + local.y * c)) / screen;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`;

const pixelCode = `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D now, next, ahead, behind;
uniform float t;
out vec4 color;
vec2 move(sampler2D map, vec2 p) {
  return (texture(map, p).rg * 255.0 - 128.0) / 5.0 / vec2(984.0, 344.0);
}
void main() {
  // Where did this pixel come from in each picture? Look twice to be exact.
  vec2 a = at - move(ahead, at) * t;
  a = at - move(ahead, a) * t;
  vec2 b = at - move(behind, at) * (1.0 - t);
  b = at - move(behind, b) * (1.0 - t);
  color = mix(texture(now, a, -0.6), texture(next, b, -0.6), smoothstep(0.0, 1.0, t));
}`;

const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (value) => value * value * (3 - 2 * value);

// Start downloading the hand pictures with the page itself, not after the scripts load,
// so the hands arrive before people start scrolling. Each screen size downloads only its own set.
const handFiles = ['human-hand', 'human-move', 'robot-hand', 'robot-move'];
const handLinks = [
  ...handFiles.map((file) => ({ href: `/hands/${file}.webp`, media: '(min-width: 821px)' })),
  ...handFiles.map((file) => ({ href: `/hands/${file}-small.webp`, media: SMALL_SCREEN })),
];

export default function Hero() {
  const section = useRef(null);
  const canvas = useRef(null);
  const light = useRef(null);
  const title = useRef(null);

  // After leaving the home page, coming back does not play the opening again.
  useEffect(() => {
    const opened = Date.now();
    return () => {
      if (Date.now() - opened > 1500) document.documentElement.setAttribute('data-seen', '');
    };
  }, []);

  useEffect(() => {
    const root = section.current;
    const board = canvas.current;
    const glow = light.current;
    const heading = title.current;
    const gl = board.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return undefined; // very old browser: the name still shows

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, toX: 0, toY: 0 };
    let ready = null;
    let width = 0;
    let height = 0;
    let start = 0;
    let frame = 0;
    let drawn = '';
    let stopped = false;

    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, vertexCode], [gl.FRAGMENT_SHADER, pixelCode]].forEach(([type, code]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);
    const spot = (name) => gl.getUniformLocation(program, name);
    const uniforms = { t: spot('t'), screen: spot('screen'), point: spot('point'), tip: spot('tip'), turn: spot('turn'), side: spot('side') };
    ['now', 'next', 'ahead', 'behind'].forEach((name, i) => gl.uniform1i(spot(name), i));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // Unpack a picture once, in the background.
    const unpack = async (src) => {
      const exact = { colorSpaceConversion: 'none' };
      try {
        return await createImageBitmap(await (await fetch(src)).blob(), exact);
      } catch {
        const image = new Image();
        image.src = src;
        await image.decode();
        return createImageBitmap(image, exact);
      }
    };

    // Cut one piece out of a big picture and give it to the graphics card.
    const texture = (sheet, [w, h], n, detailed) => {
      const piece = document.createElement('canvas');
      piece.width = w;
      piece.height = h;
      piece.getContext('2d').drawImage(sheet, -(n % COLUMNS) * w, -Math.floor(n / COLUMNS) * h);
      const result = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, result);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, piece);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, detailed ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      if (detailed) gl.generateMipmap(gl.TEXTURE_2D);
      return result;
    };

    // The screen size is checked once, so the hands never swap pictures halfway through.
    const small = window.matchMedia(SMALL_SCREEN).matches;
    const files = (name, end) => Promise.all([unpack(`/hands/${name}-hand${end}.webp`), unpack(`/hands/${name}-move${end}.webp`)]);
    const load = async ({ name, stops, ...big }) => {
      let { cell, map } = small ? SMALL : big;
      let sheet;
      let moves;
      try {
        [sheet, moves] = await files(name, small ? '-small' : '');
      } catch {
        if (!small) throw new Error('hands missing');
        // The phone versions are not there yet (run scripts/make-image-sizes.py): use the big ones
        ({ cell, map } = big);
        [sheet, moves] = await files(name, '');
      }
      const pictures = [];
      const ahead = [];
      const behind = [];
      const half = Math.ceil((stops.length - 1) / COLUMNS) * COLUMNS;
      for (let i = 0; i < stops.length && !stopped; i += 1) {
        pictures.push(texture(sheet, cell, i, true));
        if (i < stops.length - 1) {
          ahead.push(texture(moves, map, i, false));
          behind.push(texture(moves, map, i + half, false));
        }
        // Take a short break after each one, so the page never freezes.
        await new Promise((done) => { setTimeout(done, 0); });
      }
      sheet.close();
      moves.close();
      return { pictures, ahead, behind };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = board.clientWidth;
      height = board.clientHeight;
      board.width = Math.round(width * dpr);
      board.height = Math.round(height * dpr);
      gl.viewport(0, 0, board.width, board.height);
      drawn = '';
    };

    // apart: 0 = fingertips almost touching, 1 = resting apart, more = leaving the screen
    // arriving: the first entrance, 1 = just starting, 0 = done. leaving: 0 to 1 while scrolling away.
    const draw = (apart, arriving, leaving) => {
      if (!ready) return;
      const scale = Math.max(width, height * 0.8) / 1800;
      const gap = Math.max(9, width * 0.012);
      const travel = width * (width < 820 ? 0.4 : 0.25);
      const x = width / 2 + pointer.x * 12;
      const y = height * 0.475 + pointer.y * 8;
      const key = `${apart.toFixed(4)} ${arriving.toFixed(4)} ${leaving.toFixed(4)} ${x.toFixed(2)} ${y.toFixed(2)}`;
      if (key === drawn) return;
      drawn = key;

      // A small blue light between the fingertips when they are close
      glow.style.opacity = ((1 - clamp(apart * 2.6)) ** 2).toFixed(3);
      glow.style.transform = `translate(${x}px, ${y}px)`;

      gl.clear(gl.COLOR_BUFFER_BIT);
      // Fingers stay open while arriving, and relax when the hands move apart
      const pose = arriving > 0 ? Math.min(0.4, apart * 0.3) : clamp(apart);
      const rest = clamp(apart);
      gl.uniform2f(uniforms.screen, width, height);
      hands.forEach(({ tip, side, stops }, n) => {
        let i = 0;
        while (i < stops.length - 2 && stops[i + 1] < pose) i += 1;
        const { pictures, ahead, behind } = ready[n];
        [pictures[i], pictures[i + 1], ahead[i], behind[i]].forEach((item, unit) => {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, item);
        });
        // The arms come up from the lower corners, like a bridge, and turn around the fingertips
        const degrees = side < 0
          ? (arriving > 0 ? -8 - 38 * ease(clamp(apart / 1.4)) : -8 - 5 * rest + 17 * leaving)
          : (arriving > 0 ? 12 + 8 * ease(clamp(apart / 2)) : 12 + 5 * rest - 14 * leaving);
        const lift = arriving > 0 && side < 0 ? -0.1 * height * ease(clamp(apart / 2)) : 0;
        gl.uniform2f(uniforms.point, x + side * (gap + apart * travel), y + lift);
        gl.uniform2f(uniforms.tip, tip.x, tip.y);
        gl.uniform2f(uniforms.turn, scale, (degrees * Math.PI) / 180);
        gl.uniform1f(uniforms.side, side);
        gl.uniform1f(uniforms.t, clamp((pose - stops[i]) / (stops[i + 1] - stops[i])));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
    };

    // ---- When the hands move ----
    // 1. They come in once, almost touch, then rest apart so the name is easy to read.
    // 2. After that they only breathe a little.
    // 3. They reach again when someone points at the name, taps it, or scrolls back up.
    const quick = document.documentElement.hasAttribute('data-seen'); // a refresh, not the first visit
    const steps = { come: quick ? 2.2 : 3.2, reach: 1.5, hold: 0.8, part: 2.4 };
    let from = 2.2; // where this movement started
    let first = true;
    let apart = 2.2;
    let away = window.scrollY > window.innerHeight * 0.6;
    let over = false;
    if (away) { from = 1; first = false; }

    const position = (t) => {
      const close = first ? steps.come : steps.reach;
      if (t < close) return first ? from * (1 - t / close) ** 3 : from * (1 - ease(t / close));
      if (t < close + steps.hold) return 0;
      const open = (t - close - steps.hold) / steps.part;
      if (open < 1) return ease(open);
      const rest = (open - 1) * steps.part;
      return 1 - 0.035 * (1 - Math.cos(rest * 1.1));
    };
    const total = () => (first ? steps.come : steps.reach) + steps.hold + steps.part;
    const reach = (stamp) => {
      if (reduced || !start || stamp - start < total() * 1000) return; // already moving
      from = apart;
      first = false;
      start = stamp;
    };

    const tick = (stamp) => {
      // Hold still while the menu moves the page
      if (document.documentElement.dataset.menu) { frame = requestAnimationFrame(tick); return; }
      // The hands pull away while the page scrolls up
      const progress = clamp(-root.getBoundingClientRect().top / (window.innerHeight * 0.95));
      if (reduced) apart = 1;
      else if (start) apart = position(Math.max(0, (stamp - start) / 1000));
      if (progress > 0.7) away = true;
      else if (away && progress < 0.08) { away = false; reach(stamp); }
      pointer.x += (pointer.toX - pointer.x) * 0.06;
      pointer.y += (pointer.toY - pointer.y) * 0.06;
      const entering = first && start && !reduced ? clamp(1 - (stamp - start) / 1000 / steps.come) : first && !reduced ? 1 : 0;
      draw(apart + progress * 1.5, entering, progress);
      frame = requestAnimationFrame(tick);
    };

    const onName = (event) => {
      const box = heading.getBoundingClientRect();
      const half = Math.min(box.width, window.innerWidth * 0.5) / 2;
      const middle = box.left + box.width / 2;
      return Math.abs(event.clientX - middle) < Math.max(half, 120) && event.clientY > box.top && event.clientY < box.bottom;
    };
    const move = (event) => {
      if (reduced || event.pointerType === 'touch') return;
      pointer.toX = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.toY = (event.clientY / window.innerHeight) * 2 - 1;
      const now = onName(event);
      if (now && !over) reach(performance.now());
      over = now;
    };
    const tap = (event) => { if (onName(event)) reach(performance.now()); };

    resize();
    // First the name opens large and shrinks into place (see "Opening" in globals.css), then the hands come in.
    const intro = new Promise((done) => { setTimeout(done, reduced || quick ? 150 : 1800); });
    Promise.all([...hands.map(load), intro])
      .then(([human, robot]) => {
        if (stopped) return;
        ready = [human, robot];
        // Opened further down the page: the hands are already resting.
        start = performance.now() - (away ? total() * 1000 : 0);
      })
      .catch(() => { }); // without the pictures, the name still shows

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('click', tap);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);

    return () => {
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      root.removeEventListener('click', tap);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={section}>
      {handLinks.map(({ href, media }) => (
        <link key={href} rel="preload" href={href} as="fetch" crossOrigin="anonymous" media={media} />
      ))}
      <div className="hero-stage">
        <div className="glass" aria-hidden="true" />

        {/* The hands pass in front of this text */}
        <div className="hero-title" ref={title}>
          <h1>
            {name.split(' ').map((word, w) => (
              <Fragment key={word}>
                {w > 0 && ' '}
                <span className="word">
                  {[...word].map((letter, i) => (
                    <span key={i} className="letter" data-letter={letter} style={{ '--n': i + w * 6 }}>{letter}</span>
                  ))}
                </span>
              </Fragment>
            ))}
          </h1>
          <p>
            <span>
              <em>Human ideas</em> in code
            </span>
          </p>
        </div>

        <i ref={light} className="hero-light" aria-hidden="true" />
        <canvas ref={canvas} className="hero-hands" aria-hidden="true" />

        <div className="hero-foot">
          <div>
            <p className="hero-role">UI/UX Designer &amp; Creative Developer</p>
            <small>Tech Lead at Bizleap</small>
          </div>
          <ul className="pills" aria-label="What I do">
            <li>UI/UX</li>
            <li>Frontend</li>
            <li>SEO</li>
          </ul>
        </div>
      </div>
    </section>
  );
}