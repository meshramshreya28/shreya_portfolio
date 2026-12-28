'use client';

import { useEffect, useRef, useState } from 'react';
import { answers } from '@/data/site';
import { responsive } from '@/lib/images';

const clamp = (n) => Math.min(1, Math.max(0, n));

// ---------- Design: drag the edge to compare how the page is built with how it looks ----------
export function Compare() {
    const box = useRef(null);

    useEffect(() => {
        const el = box.current;
        const row = el.closest('.skill');
        let frame = 0;
        let now = null; // null: the edge is in its own place
        let goal = 0;
        let holding = false;
        const atRest = () => Number(row.style.getPropertyValue('--wipe')) || 0;

        const step = () => {
            if (!holding) goal = atRest();
            now += (goal - now) * 0.16;
            if (!holding && Math.abs(goal - now) < 0.002) {
                now = null;
                frame = 0;
                el.style.removeProperty('--wipe');
                return;
            }
            el.style.setProperty('--wipe', now.toFixed(4));
            frame = requestAnimationFrame(step);
        };
        const move = (event) => {
            const size = el.getBoundingClientRect();
            const x = (event.clientX - size.left) / size.width;
            const y = (event.clientY - size.top) / size.height;
            goal = clamp((x + 0.08 * y) / 1.12); // the edge leans, so it follows the finger at every height
            if (now === null) now = atRest();
            holding = true;
            if (!frame) frame = requestAnimationFrame(step);
        };
        const leave = () => { holding = false; };

        el.addEventListener('pointermove', move);
        el.addEventListener('pointerdown', move);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointercancel', leave);
        return () => {
            cancelAnimationFrame(frame);
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerdown', move);
            el.removeEventListener('pointerleave', leave);
            el.removeEventListener('pointercancel', leave);
        };
    }, []);

    return (
        <div ref={box} className="proof-window proof-compare" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...responsive('/proof/design-sketch.webp')} src="/proof/design-sketch.webp" alt="" loading="lazy" width="1600" height="733" draggable="false" />
            <div className="proof-after">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...responsive('/proof/design.webp')} src="/proof/design.webp" alt="" loading="lazy" width="1600" height="733" draggable="false" />
            </div>
            <i className="proof-edge" />
            <span className="proof-handle">
                <svg viewBox="0 0 24 24"><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5" /></svg>
            </span>
        </div>
    );
}

// ---------- Code: the hand as living lines that move away from the pointer ----------
const vertexCode = `attribute vec2 corner; varying vec2 at;
void main() { at = vec2(corner.x, 1.0 - corner.y); gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0); }`;

const pixelCode = `precision highp float;
varying vec2 at;
uniform sampler2D map;    // red: how bright the hand is, green: where the hand is
uniform vec2 size;        // window size in CSS pixels
uniform vec4 crop;        // which part of the picture is visible
uniform vec3 pointer;     // x, y in CSS pixels, and strength
uniform float time, gap, thin;
vec2 hand(vec2 p) { return texture2D(map, crop.xy + p / size * crop.zw).rg; }
float lift(vec2 p) {
  vec2 d = p - pointer.xy;
  float far = length(d) / (size.y * 0.42);
  float push = exp(-far * far * 3.0) * pointer.z;
  return hand(p).r * gap * 3.2
    + push * gap * (3.4 + 1.5 * sin(length(d) * 0.07 - time * 5.0))
    + sin(p.x * 0.011 + time * 0.9) * gap * 0.22;
}
void main() {
  vec2 p = at * size;
  float glow = 0.0, core = 0.0, near = 0.0;
  float first = floor(p.y / gap) - 1.0;
  for (int i = 0; i < 12; i++) {
    float y = (first + float(i)) * gap;
    vec2 q = vec2(p.x, y);
    vec2 h = hand(q);
    if (h.g < 0.45) continue;
    float up = lift(q);
    float slope = (lift(q + vec2(2.0, 0.0)) - up) * 0.5;
    float d = abs(p.y - (y - up)) / sqrt(1.0 + slope * slope);
    float power = min(1.0, 0.24 + h.r);
    core = max(core, (1.0 - smoothstep(thin * 0.45, thin * 1.25, d)) * power);
    glow += exp(-d * d * 0.05) * power * 0.16;
  }
  vec2 d = p - pointer.xy;
  near = exp(-dot(d, d) / (size.y * size.y * 0.09)) * pointer.z;
  vec3 line = mix(vec3(0.31, 0.49, 1.0), vec3(0.86, 0.91, 1.0), clamp(core * core * 0.55 + near * 0.6, 0.0, 1.0));
  vec2 c = (at - vec2(0.56, 0.5)) * vec2(1.75, 1.7);
  vec3 back = vec3(0.02, 0.027, 0.055) + vec3(0.08, 0.2, 0.9) * pow(max(0.0, 1.0 - length(c)), 2.0) * 0.4;
  gl_FragColor = vec4(back + line * core + vec3(0.05, 0.14, 0.6) * min(glow, 0.8), 1.0);
}`;

export function Lines() {
    const box = useRef(null);
    const canvas = useRef(null);

    useEffect(() => {
        const el = box.current;
        const board = canvas.current;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const gl = board.getContext('webgl', { antialias: false, alpha: false });
        if (!gl) return undefined; // the picture underneath stays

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
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
        const corner = gl.getAttribLocation(program, 'corner');
        gl.enableVertexAttribArray(corner);
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
        const spot = {};
        ['size', 'crop', 'pointer', 'time', 'gap', 'thin'].forEach((name) => { spot[name] = gl.getUniformLocation(program, name); });

        let frame = 0;
        let ready = false;
        let visible = false;
        let width = 0;
        let height = 0;
        const pointer = { x: 0, y: 0, toX: 0, toY: 0, power: 0, goal: 0 };
        const row = el.closest('.skill');
        let touched = false; // the visitor is moving over the lines
        let seen = 0; // last moment this window was on
        let wave = 0; // when the first wave started, 0 = not yet, -1 = done

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            width = el.clientWidth;
            height = el.clientHeight;
            board.width = Math.round(width * dpr);
            board.height = Math.round(height * dpr);
            gl.viewport(0, 0, board.width, board.height);
            gl.uniform2f(spot.size, width, height);
            // Same crop as the photo next to it: object-fit cover, 50% or 72% from the left
            const seen = Math.min(1, width / height / (1600 / 733));
            gl.uniform4f(spot.crop, (1 - seen) * (window.innerWidth > 820 ? 0.5 : 0.72), 0, seen, 1);
            gl.uniform1f(spot.gap, Math.max(5.2, height / 78));
            gl.uniform1f(spot.thin, height > 420 ? 0.95 : 0.75);
        };
        const draw = (stamp) => {
            // Not the window that is on right now: wait without drawing
            if (row.classList.contains('is-later') || (row.nextElementSibling?.classList.contains('is-active') && stamp - seen > 1500)) {
                wave = 0;
                frame = requestAnimationFrame(draw);
                return;
            }
            if (row.classList.contains('is-active')) seen = stamp;
            // One wave runs along the hand by itself, so people see that the lines can move
            if (!wave && Number(row.style.getPropertyValue('--wipe')) > 0.9) wave = stamp;
            if (wave > 0 && !touched) {
                const t = (stamp - wave) / 2600;
                pointer.toX = width * (0.04 + 0.84 * t);
                pointer.toY = height * (0.5 - 0.16 * t);
                if (t < 0.1) { pointer.x = pointer.toX; pointer.y = pointer.toY; }
                pointer.goal = t < 0.8 ? 1 : 0;
                if (t >= 1) wave = -1;
            }
            pointer.x += (pointer.toX - pointer.x) * 0.14;
            pointer.y += (pointer.toY - pointer.y) * 0.14;
            pointer.power += (pointer.goal - pointer.power) * 0.07;
            gl.uniform3f(spot.pointer, pointer.x, pointer.y, pointer.power);
            gl.uniform1f(spot.time, (stamp / 1000) % 1000);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            frame = requestAnimationFrame(draw);
        };
        const run = () => {
            cancelAnimationFrame(frame);
            if (visible && ready) frame = requestAnimationFrame(draw);
        };

        const image = new Image();
        image.onload = () => {
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
            [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((side) => gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE));
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            ready = true;
            resize();
            board.classList.add('is-ready');
            run();
        };

        const move = (event) => {
            const size = el.getBoundingClientRect();
            pointer.toX = event.clientX - size.left;
            pointer.toY = event.clientY - size.top;
            touched = true;
            wave = -1;
            if (pointer.power < 0.05) { pointer.x = pointer.toX; pointer.y = pointer.toY; }
            pointer.goal = 1;
        };
        const leave = () => { pointer.goal = 0; touched = false; };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (!visible) wave = 0; // once more when it comes back into view
            if (visible && !image.src) image.src = '/proof/code-map.webp';
            run();
        }, { rootMargin: '200px' });

        observer.observe(el);
        window.addEventListener('resize', resize);
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerdown', move);
        el.addEventListener('pointerleave', leave);
        el.addEventListener('pointercancel', leave);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            image.onload = null;
            window.removeEventListener('resize', resize);
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerdown', move);
            el.removeEventListener('pointerleave', leave);
            el.removeEventListener('pointercancel', leave);
        };
    }, []);

    return (
        <div ref={box} className="proof-window" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...responsive('/proof/code.webp')} src="/proof/code.webp" alt="" loading="lazy" width="1600" height="733" />
            <div className="proof-after">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...responsive('/proof/code-lines.webp')} src="/proof/code-lines.webp" alt="" loading="lazy" width="1600" height="733" />
                <canvas ref={canvas} />
            </div>
            <i className="proof-edge" />
        </div>
    );
}

// ---------- Search: pick a question, it types itself, and the real answer from site.js comes in ----------
// `amount` is how much has been typed so far, from 0 to 1. After a click, the visitor is in charge.
export function Search({ amount }) {
    const [picked, setPicked] = useState(null);
    const [letters, setLetters] = useState(0);
    const item = answers[picked ?? 0];
    const typed = picked === null ? Math.round(amount * item.question.length) : letters;
    const done = typed >= item.question.length;

    // Typing goes by the clock, so it takes the same time on every computer.
    useEffect(() => {
        if (picked === null) return undefined;
        const start = performance.now();
        const timer = setInterval(() => {
            const count = Math.min(item.question.length, Math.floor((performance.now() - start) / 32));
            setLetters(count);
            if (count === item.question.length) clearInterval(timer);
        }, 32);
        return () => clearInterval(timer);
    }, [picked, item]);

    return (
        <div className="proof-window proof-search">
            <p className="proof-box">
                <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.8" /><path d="m13 13 5 5" /></svg>
                <span>{item.question.slice(0, typed)}<i /></span>
            </p>
            <p className={`proof-answer ${done ? 'is-in' : ''}`} aria-live="polite">{item.answer}</p>
            <div className="proof-ask">
                {answers.map(({ question }, i) => (
                    <button
                        key={question}
                        type="button"
                        aria-pressed={i === (picked ?? 0)}
                        onClick={() => { if (i !== picked) { setPicked(i); setLetters(0); } }}
                    >
                        {question}
                    </button>
                ))}
            </div>
        </div>
    );
}