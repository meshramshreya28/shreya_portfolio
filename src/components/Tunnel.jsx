'use client';

import { useEffect, useRef, useState } from 'react';
import useStepScroll from './useStepScroll';

const words = ['Design', 'Engineering', 'Search'];
const CALM = 0.0024; // speed while a word is showing
const JUMP = 0.3; // speed when the word changes

const vertexCode = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

// public/tunnel/tunnel.webp holds one quarter of the tunnel, starting at its centre.
// The graphics card mirrors it four times and moves the camera forward through it, without an end.
const pixelCode = `
precision highp float;
uniform vec2 size;
uniform sampler2D photo;
uniform float travel; // how far we have flown
uniform float blur;   // how much the lights stretch
uniform float light;  // 0 = dark, 1 = fully lit
uniform float burst;  // 1 at the moment the word changes, then back to 0
const float LOOP = 1.2;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// What we see after flying "d" further in. Things near the edge are closer, so they pass faster.
vec3 look(vec2 p, float d) {
  float near = 0.62 + 0.38 * length(p);
  vec3 c = texture2D(photo, p / (1.0 + near * d)).rgb;
  return c * c; // work with real light, so bright spots stay bright when they blur
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - size) / size.y;
  float aspect = size.x / size.y;
  vec2 p = abs(uv);
  p.x /= max(aspect, 1.15);
  float grain = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))); // even, fine grain

  // Two views, half a loop apart, melt into each other. This hides the repeat.
  vec3 color = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float at = fract(travel / LOOP + float(k) * 0.5);
    float weight = sin(at * 3.14159);
    weight *= weight;
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 12; i++) {
      float t = (float(i) + grain) / 12.0;
      sum += look(p, max(0.0, at * LOOP + (t - 0.5) * (0.012 + blur)));
    }
    color += sum / 12.0 * weight;
  }

  // A faint blue light from both sides
  float edge = smoothstep(0.25, 1.1, p.x);
  color += vec3(0.03, 0.06, 0.2) * edge * exp(-abs(uv.y) * 7.0) * 0.16;


  // The burst of light when the tunnel jumps
  float ray = 0.55 + 0.45 * hash(vec2(floor(atan(abs(uv.y), abs(uv.x)) * 34.0), 8.0));
  color *= 1.0 + burst * 0.5;
  color += vec3(0.010, 0.024, 0.085) * burst * ray * exp(-length(uv) * 1.1) * smoothstep(0.0, 0.5, length(uv));
  color += vec3(0.8, 0.86, 1.0) * burst * exp(-abs(uv.y) * 15.0) * smoothstep(0.3, 1.6, abs(uv.x)) * 0.45;

  // The lights switch on from the middle outwards as you scroll in
  color *= smoothstep(0.0, 1.0, light * 1.8 - length(uv) * 0.36);
  // Melt into the page at the top and bottom
  color *= smoothstep(0.0, 0.12, 1.0 - abs(uv.y));
  // Split the light into its colour and its white part. Bright white stays pure white,
  // while weak grey haze drops to black, so nothing covers the page like a layer.
  float white = min(color.r, min(color.g, color.b));
  vec3 tint = color - white;
  tint.g *= 0.36; // turquoise becomes the cobalt blue of the page
  color = tint * (1.0 + 1.4 * smoothstep(0.1, 0.6, max(tint.g, tint.b)));
  color += vec3(0.97, 0.99, 1.04) * pow(white, 1.3) * (1.0 + 2.2 * smoothstep(0.06, 0.5, white));
  color = max(color - 0.0035, 0.0); // true black, the same as the page
  color = 1.0 - exp(-color * 2.1);
  color = sqrt(color) * (1.0 + (grain - 0.5) * 0.12);
  gl_FragColor = vec4(color, 1.0);
}`;

// A tunnel of light. It drifts slowly, and jumps forward each time the word changes.
export default function Tunnel() {
  const section = useRef(null);
  const canvas = useRef(null);
  const [active, setActive] = useState(0);

  // One scroll, one word: Design, Engineering and Search always come one after another,
  // however fast someone scrolls. Design stops as soon as the tunnel fills the screen,
  // Engineering in the middle, Search at the end, so the next scroll after Search moves on.
  useStepScroll(() => {
    const root = section.current;
    if (!root) return [window.scrollY];
    const top = root.getBoundingClientRect().top + window.scrollY;
    const room = Math.max(1, root.offsetHeight - window.innerHeight);
    return words.map((_, i) => Math.round(top + (room * i) / (words.length - 1)));
  });

  useEffect(() => {
    const root = section.current;
    const board = canvas.current;
    const gl = board.getContext('webgl', { alpha: false, antialias: false });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = 0;
    let word = 0;
    let speed = CALM;
    let push = 0; // the extra speed of a jump, forward or back
    let quality = 1; // goes down by itself on slow devices
    let time = 16;
    let slow = 0;
    let travel = 0;
    let light = reduced ? 1 : 0;
    let paint = () => { };

    if (gl) {
      const program = gl.createProgram();
      [[gl.VERTEX_SHADER, vertexCode], [gl.FRAGMENT_SHADER, pixelCode]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      });
      gl.linkProgram(program);
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const spot = gl.getAttribLocation(program, 'p');
        gl.enableVertexAttribArray(spot);
        gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
        // Black until the picture has loaded
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([name, value]) => gl.texParameteri(gl.TEXTURE_2D, name, value));
        const photo = new Image();
        photo.onload = () => {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
          paint();
        };
        photo.src = '/tunnel/tunnel.webp';

        const uniform = (name) => gl.getUniformLocation(program, name);
        const [size, flown, blur, burst, lit] = ['size', 'travel', 'blur', 'burst', 'light'].map(uniform);
        paint = () => {
          gl.viewport(0, 0, board.width, board.height);
          gl.uniform2f(size, board.width, board.height);
          gl.uniform1f(flown, travel);
          const extra = Math.max(0, Math.abs(speed - CALM));
          gl.uniform1f(blur, Math.min(0.75, extra * 6));
          gl.uniform1f(burst, Math.min(1, extra / (JUMP * 0.5)));
          gl.uniform1f(lit, light);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
      }
    }

    const resize = () => {
      // The picture is soft on purpose, so it does not need every pixel. This keeps it fast.
      const scale = Math.min(window.devicePixelRatio || 1, 1.25, 1440 / Math.max(1, board.clientWidth)) * quality;
      board.width = Math.round(board.clientWidth * scale);
      board.height = Math.round(board.clientHeight * scale);
      paint();
    };

    const tick = (stamp) => {
      // Hold still while the menu moves the page
      if (document.documentElement.dataset.menu) { frame = requestAnimationFrame(tick); return; }
      // Keep it smooth: if frames take too long, draw fewer pixels. The picture is soft, so it hardly shows.
      const took = stamp - last;
      if (took > 0 && took < 250) time += (took - time) * 0.1;
      slow = time > 21 ? slow + 1 : 0;
      if (slow > 20 && quality > 0.45) {
        quality *= 0.8;
        slow = 0;
        time = 16;
        resize();
      }
      const pace = Math.min(3, (stamp - last) / 16.67) || 1; // same speed on every screen
      last = stamp;
      // Light up while scrolling in, go dark while scrolling out
      const box = root.getBoundingClientRect();
      const screen = window.innerHeight;
      const seen = Math.min(1, Math.max(0, Math.min((screen - box.top) / screen, box.bottom / screen) * 1.5 - 0.08));
      if (!reduced) light = seen * seen * (3 - 2 * seen);
      root.style.setProperty('--light', light.toFixed(3));
      const room = Math.max(1, root.offsetHeight - window.innerHeight);
      const progress = Math.min(0.999, Math.max(0, -box.top / room));
      const next = Math.floor(progress * words.length);
      if (next !== word) {
        push = next > word ? JUMP : -JUMP; // scrolling back flies back
        word = next;
        setActive(next);
      }
      // The jump builds up softly, then glides to a stop
      push *= 0.955 ** pace;
      speed += (CALM + push - speed) * (1 - 0.88 ** pace);
      travel = (travel + speed * pace) % 120; // 100 whole loops
      if (!reduced) paint();
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="tunnel" ref={section} aria-label="Design, engineering and search">
      <div className="tunnel-stage">
        <canvas ref={canvas} aria-hidden="true" />
        {words.map((item, i) => (
          <p key={item} className={i === active ? 'is-on' : ''}>{item}</p>
        ))}
      </div>
    </section>
  );
}