'use client';

import { useEffect, useRef, useState } from 'react';

const tabs = [
  { id: 'mesh', label: 'Silk mesh' },
  { id: 'type', label: 'Type' },
  { id: 'curve', label: 'Curves' },
];

function Slider({ label, value, shown = value, onChange, ...range }) {
  return (
    <label className="slider">
      <span>
        {label} <output>{shown}</output>
      </span>
      <input type="range" value={value} onChange={(event) => onChange(Number(event.target.value))} {...range} />
    </label>
  );
}

// Runs a drawing function on a canvas, only while the canvas is on screen.
function useCanvas(draw) {
  const ref = useRef(null);
  const latest = useRef(draw);

  useEffect(() => {
    latest.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    let frame = 0;
    let time = 0;

    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      latest.current(ctx, width, height, time, mouse);
    };
    const loop = () => {
      if (!reduced) time += 1;
      paint();
      frame = requestAnimationFrame(loop);
    };
    const move = (event) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = event.clientX - box.left;
      mouse.y = event.clientY - box.top;
    };
    const leave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) loop();
    });

    observer.observe(canvas);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, []);

  return ref;
}

function Mesh() {
  const [speed, setSpeed] = useState(4);
  const [density, setDensity] = useState(36);

  const ref = useCanvas((ctx, width, height, time, mouse) => {
    const rows = 16;
    const t = time * speed * 0.005;
    const grid = [];
    for (let r = 0; r <= rows; r += 1) {
      grid[r] = [];
      for (let c = 0; c <= density; c += 1) {
        let x = (c / density) * width;
        let y = (r / rows) * height + Math.sin(c * 0.25 + t) * 16 + Math.cos(r * 0.3 + t * 0.8) * 12;
        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const distance = Math.hypot(dx, dy) || 1;
        const near = Math.max(0, 1 - distance / 150);
        x -= (dx / distance) * near * 28;
        y -= (dy / distance) * near * 28;
        grid[r][c] = { x, y, near };
      }
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(127, 155, 255, 0.28)';
    ctx.beginPath();
    grid.forEach((row) => row.forEach((p, c) => (c ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))));
    for (let c = 0; c <= density; c += 1) {
      grid.forEach((row, r) => (r ? ctx.lineTo(row[c].x, row[c].y) : ctx.moveTo(row[c].x, row[c].y)));
    }
    ctx.stroke();
    grid.flat().forEach((p) => {
      ctx.fillStyle = p.near > 0.1 ? '#F5F5F3' : '#5F7FF5';
      ctx.fillRect(p.x - 1, p.y - 1, 2 + p.near * 2, 2 + p.near * 2);
    });
  });

  return (
    <>
      <canvas ref={ref} className="lab-canvas" role="img" aria-label="A woven mesh that moves away from the pointer" />
      <div className="lab-controls">
        <Slider label="Speed" value={speed} min={1} max={12} step={1} onChange={setSpeed} />
        <Slider label="Density" value={density} min={16} max={56} step={4} onChange={setDensity} />
      </div>
    </>
  );
}

function Type() {
  const [weight, setWeight] = useState(700);
  const [spacing, setSpacing] = useState(-0.04);
  const [text, setText] = useState('Type something here');

  return (
    <>
      <div className="lab-type">
        <p style={{ fontWeight: weight, letterSpacing: `${spacing}em` }}>{text || 'Type something here'}</p>
      </div>
      <div className="lab-controls">
        <Slider label="Weight" value={weight} min={200} max={800} step={20} onChange={setWeight} />
        <Slider
          label="Letter spacing"
          value={spacing}
          shown={`${spacing.toFixed(2)}em`}
          min={-0.08}
          max={0.25}
          step={0.01}
          onChange={setSpacing}
        />
        <label className="slider">
          <span>Your text</span>
          <input type="text" value={text} maxLength={60} onChange={(event) => setText(event.target.value)} />
        </label>
      </div>
    </>
  );
}

function Curve() {
  const [x, setX] = useState(3);
  const [y, setY] = useState(4);

  const ref = useCanvas((ctx, width, height, time) => {
    const size = Math.min(width, height) * 0.4;
    for (let layer = 0; layer < 5; layer += 1) {
      ctx.strokeStyle = layer === 4 ? '#F5F5F3' : `rgba(95, 127, 245, ${0.15 + layer * 0.15})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 500; i += 1) {
        const angle = (i / 500) * Math.PI * 2;
        ctx.lineTo(
          width / 2 + size * 1.4 * Math.sin(x * angle + time * 0.008 + layer * 0.07),
          height / 2 + size * Math.sin(y * angle),
        );
      }
      ctx.stroke();
    }
  });

  return (
    <>
      <canvas ref={ref} className="lab-canvas" role="img" aria-label="Looping curves drawn from two waves" />
      <div className="lab-controls">
        <Slider label="Sideways waves" value={x} min={1} max={9} step={1} onChange={setX} />
        <Slider label="Upward waves" value={y} min={1} max={9} step={1} onChange={setY} />
      </div>
    </>
  );
}

export default function Lab() {
  const [active, setActive] = useState('mesh');

  return (
    <section id="lab" className="lab" aria-labelledby="lab-title">
      <div className="lab-head">
        <h2 id="lab-title">
          The <em>lab</em>
        </h2>
        <div className="lab-tabs" role="group" aria-label="Choose an experiment">
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={active === tab.id} onClick={() => setActive(tab.id)}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="lab-stage">
        {active === 'mesh' && <Mesh />}
        {active === 'type' && <Type />}
        {active === 'curve' && <Curve />}
      </div>
    </section>
  );
}
