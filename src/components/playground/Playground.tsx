'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sliders, RefreshCw, Terminal, Play } from 'lucide-react';

export default function Playground() {
  const [activeTab, setActiveTab] = useState<'mesh' | 'kinetic' | 'lissajous'>('mesh');

  // Canvas refs
  const meshCanvasRef = useRef<HTMLCanvasElement>(null);
  const lissajousCanvasRef = useRef<HTMLCanvasElement>(null);

  // Kinetic Typography Controls
  const [fontStretch, setFontStretch] = useState(500);
  const [letterSpacing, setLetterSpacing] = useState(-0.04);
  const [customText, setCustomText] = useState('EXPERIENCE FORM THROUGH MOTION & CODE');

  // Lissajous parameters
  const [freqX, setFreqX] = useState(3);
  const [freqY, setFreqY] = useState(4);
  const [phase, setPhase] = useState(0);

  // Mesh wave parameters
  const [waveSpeed, setWaveSpeed] = useState(0.02);
  const [particleDensity, setParticleDensity] = useState(32);

  // 1. Particle Wave Canvas Loop
  useEffect(() => {
    if (activeTab !== 'mesh') return;
    const canvas = meshCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', resize);

    let time = 0;
    let mouse = { x: width / 2, y: height / 2, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background subtle monochrome fill
      ctx.fillStyle = '#F4F1EB';
      ctx.fillRect(0, 0, width, height);

      const rows = 12;
      const cols = particleDensity;
      const spacingX = width / cols;
      const spacingY = height / rows;

      ctx.fillStyle = '#0A0A0A';
      ctx.strokeStyle = 'rgba(10, 10, 10, 0.12)';
      ctx.lineWidth = 1;

      const points: { x: number; y: number }[][] = [];

      for (let r = 0; r <= rows; r++) {
        points[r] = [];
        for (let c = 0; c <= cols; c++) {
          const baseX = c * spacingX;
          const baseY = r * spacingY;

          // Mathematical sine wave distortion
          const wave = Math.sin(c * 0.25 + time) * 16 + Math.cos(r * 0.3 + time * 0.8) * 12;

          let posX = baseX;
          let posY = baseY + wave;

          // Mouse gravity interaction
          if (mouse.active) {
            const dx = mouse.x - posX;
            const dy = mouse.y - posY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              const force = (1 - dist / 140) * 24;
              posX -= (dx / dist) * force;
              posY -= (dy / dist) * force;
            }
          }

          points[r][c] = { x: posX, y: posY };

          // Draw node
          ctx.beginPath();
          ctx.arc(posX, posY, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw connecting mesh lines
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          if (c < cols) {
            ctx.beginPath();
            ctx.moveTo(points[r][c].x, points[r][c].y);
            ctx.lineTo(points[r][c + 1].x, points[r][c + 1].y);
            ctx.stroke();
          }
          if (r < rows) {
            ctx.beginPath();
            ctx.moveTo(points[r][c].x, points[r][c].y);
            ctx.lineTo(points[r + 1][c].x, points[r + 1][c].y);
            ctx.stroke();
          }
        }
      }

      time += waveSpeed;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeTab, waveSpeed, particleDensity]);

  // 2. Lissajous Harmonic Curve Loop
  useEffect(() => {
    if (activeTab !== 'lissajous') return;
    const canvas = lissajousCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', resize);

    let tOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = '#F4F1EB';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = '#0A0A0A';
      ctx.lineWidth = 1.5;

      const cx = width / 2;
      const cy = height / 2;
      const radiusX = Math.min(width, height) * 0.38;
      const radiusY = Math.min(width, height) * 0.38;

      ctx.beginPath();
      const steps = 600;
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const x = cx + radiusX * Math.sin(freqX * theta + phase + tOffset);
        const y = cy + radiusY * Math.sin(freqY * theta);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      tOffset += 0.015;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [activeTab, freqX, freqY, phase]);

  return (
    <section
      id="playground"
      className="w-full py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 bg-[#F4F1EB] text-[#0A0A0A] select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#E5E2DC] pb-8">
          <div>
            <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#929292] block mb-3">
              03 // EXPERIMENTAL LAB & PLAYGROUND
            </span>
            <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#0A0A0A]">
              CREATIVE LAB
            </h2>
            <span className="font-editorial-serif text-xl sm:text-2xl text-[#929292] italic font-normal block mt-2">
              interactive mathematical canvases & procedural motion
            </span>
          </div>

          {/* Experiment Switcher Tabs */}
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
            <button
              onClick={() => setActiveTab('mesh')}
              className={`px-3.5 py-2 border transition-colors ${
                activeTab === 'mesh'
                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F1EB]'
                  : 'border-[#E5E2DC] bg-[#F4F1EB] text-[#929292] hover:text-[#0A0A0A]'
              }`}
            >
              [ 01 // PARTICLE MESH ]
            </button>
            <button
              onClick={() => setActiveTab('kinetic')}
              className={`px-3.5 py-2 border transition-colors ${
                activeTab === 'kinetic'
                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F1EB]'
                  : 'border-[#E5E2DC] bg-[#F4F1EB] text-[#929292] hover:text-[#0A0A0A]'
              }`}
            >
              [ 02 // KINETIC TYPE ]
            </button>
            <button
              onClick={() => setActiveTab('lissajous')}
              className={`px-3.5 py-2 border transition-colors ${
                activeTab === 'lissajous'
                  ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F1EB]'
                  : 'border-[#E5E2DC] bg-[#F4F1EB] text-[#929292] hover:text-[#0A0A0A]'
              }`}
            >
              [ 03 // LISSAJOUS ]
            </button>
          </div>
        </div>

        {/* Experiment 01: Particle Wave Canvas */}
        {activeTab === 'mesh' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="col-span-1 lg:col-span-8 border border-[#E5E2DC] bg-[#F4F1EB] rounded-[2px] overflow-hidden">
              <div className="h-9 px-4 border-b border-[#E5E2DC] bg-[#EAE7E0] flex items-center justify-between font-mono text-[10px] text-[#929292] uppercase tracking-wider">
                <span>INTERACTIVE 2D WAVE CANVAS // HOVER TO REPEL</span>
                <span>60FPS PROJECTION</span>
              </div>
              <div className="w-full h-[420px] sm:h-[500px] relative">
                <canvas ref={meshCanvasRef} className="w-full h-full block cursor-crosshair" />
              </div>
            </div>

            {/* Controls Panel */}
            <div className="col-span-1 lg:col-span-4 p-6 sm:p-8 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-6">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-[#0A0A0A] font-semibold border-b border-[#E5E2DC] pb-3">
                <Sliders className="w-4 h-4 text-[#0A0A0A]" />
                <span>PARAMETERS & HARMONICS</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>WAVE OSCILLATION VELOCITY</span>
                  <span className="text-[#0A0A0A]">{Math.round(waveSpeed * 1000)} MS</span>
                </div>
                <input
                  type="range"
                  min="0.005"
                  max="0.06"
                  step="0.005"
                  value={waveSpeed}
                  onChange={(e) => setWaveSpeed(parseFloat(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>GRID NODE DENSITY</span>
                  <span className="text-[#0A0A0A]">{particleDensity} NODES</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="48"
                  step="4"
                  value={particleDensity}
                  onChange={(e) => setParticleDensity(parseInt(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="p-4 border border-[#E5E2DC] bg-[#F4F1EB] font-mono text-[10px] leading-relaxed text-[#929292] uppercase">
                <span className="text-[#0A0A0A] font-medium block mb-1">TECHNICAL SPEC //</span>
                Algorithmic 2D spring grid calculating continuous trigonometric offsets against pointer vector coordinates with zero dropped frames.
              </div>
            </div>
          </div>
        )}

        {/* Experiment 02: Kinetic Variable Typography */}
        {activeTab === 'kinetic' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="col-span-1 lg:col-span-8 p-8 sm:p-14 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col justify-center min-h-[420px] sm:min-h-[500px]">
              <span className="font-mono text-[10px] tracking-widest text-[#929292] uppercase mb-4 block">
                LIVE INTERPOLATION RENDER
              </span>
              <p
                className="font-display uppercase text-[#0A0A0A] transition-all duration-150 leading-[0.92]"
                style={{
                  fontWeight: fontStretch,
                  letterSpacing: `${letterSpacing}em`,
                  fontSize: 'clamp(32px, 4.8vw, 68px)',
                }}
              >
                {customText}
              </p>
            </div>

            {/* Typography Controls */}
            <div className="col-span-1 lg:col-span-4 p-6 sm:p-8 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-6">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-[#0A0A0A] font-semibold border-b border-[#E5E2DC] pb-3">
                <Sliders className="w-4 h-4 text-[#0A0A0A]" />
                <span>VARIABLE FONT METRICS</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>WEIGHT AXIS</span>
                  <span className="text-[#0A0A0A]">{fontStretch}</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="700"
                  step="25"
                  value={fontStretch}
                  onChange={(e) => setFontStretch(parseInt(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>TRACKING (LETTER-SPACING)</span>
                  <span className="text-[#0A0A0A]">{letterSpacing.toFixed(2)}EM</span>
                </div>
                <input
                  type="range"
                  min="-0.08"
                  max="0.25"
                  step="0.01"
                  value={letterSpacing}
                  onChange={(e) => setLetterSpacing(parseFloat(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] text-[#929292] uppercase">CUSTOM STRING INPUT</span>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="px-3 py-2 border border-[#E5E2DC] bg-[#F4F1EB] font-mono text-xs uppercase tracking-wider text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Experiment 03: Lissajous Harmonic Curve */}
        {activeTab === 'lissajous' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="col-span-1 lg:col-span-8 border border-[#E5E2DC] bg-[#F4F1EB] rounded-[2px] overflow-hidden">
              <div className="h-9 px-4 border-b border-[#E5E2DC] bg-[#EAE7E0] flex items-center justify-between font-mono text-[10px] text-[#929292] uppercase tracking-wider">
                <span>MATHEMATICAL HARMONIC CURVE // PROCEDURAL DRAWING</span>
                <span>F_X: {freqX} · F_Y: {freqY}</span>
              </div>
              <div className="w-full h-[420px] sm:h-[500px] relative">
                <canvas ref={lissajousCanvasRef} className="w-full h-full block" />
              </div>
            </div>

            {/* Lissajous Controls */}
            <div className="col-span-1 lg:col-span-4 p-6 sm:p-8 border border-[#E5E2DC] bg-[#EAE7E0] flex flex-col gap-6">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-[#0A0A0A] font-semibold border-b border-[#E5E2DC] pb-3">
                <Sliders className="w-4 h-4 text-[#0A0A0A]" />
                <span>HARMONIC RATIOS</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>FREQUENCY X RATIO</span>
                  <span className="text-[#0A0A0A]">{freqX}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="9"
                  step="1"
                  value={freqX}
                  onChange={(e) => setFreqX(parseInt(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>FREQUENCY Y RATIO</span>
                  <span className="text-[#0A0A0A]">{freqY}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="9"
                  step="1"
                  value={freqY}
                  onChange={(e) => setFreqY(parseInt(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between font-mono text-[11px] text-[#929292] uppercase">
                  <span>PHASE SHIFT (Δ)</span>
                  <span className="text-[#0A0A0A]">{phase.toFixed(2)} RAD</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3.14"
                  step="0.1"
                  value={phase}
                  onChange={(e) => setPhase(parseFloat(e.target.value))}
                  className="accent-[#0A0A0A] cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
