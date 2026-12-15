'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ModeId } from '@/concierge/modes';

const POINTS = 900;
type Point = [x: number, y: number, z: number];
const TAU = Math.PI * 2;

/** Where point i of n sits in each mode's figure. Coordinates are roughly -1..1. */
const figures: Record<ModeId, (i: number, n: number, r: (k: number) => number) => Point> = {
  // a galaxy: one core, three arms
  explore: (i, n, r) => { const t = Math.sqrt(i / n), a = (i % 3) * (TAU / 3) + t * 4.4 + r(1) * 0.28, d = t * 0.98; return [Math.cos(a) * d, r(2) * 0.2 * (1 - t) + r(4) * 0.03, Math.sin(a) * d]; },
  // many paths that converge on one decision
  solve: (i, n, r) => { const path = i % 15, t = Math.pow(Math.floor(i / 15) / (n / 15), 0.8), a = (path / 15) * TAU, w = (1 - t) * 0.95 + 0.02; return [Math.cos(a + t * 1.4) * w, 1 - t * 1.8 + r(1) * 0.02, Math.sin(a + t * 1.4) * w]; },
  // a lattice: structure that carries load
  build: (i, _n, r) => { const axis = i % 3, g = (k: number) => (Math.floor(Math.abs(r(k)) * 3.999) / 3) * 1.4 - 0.7, p: Point = [g(1), g(2), g(3)]; p[axis] = r(4) * 0.7; return p; },
  // a terrain under observation
  opportunities: (i) => { const c = 30, x = (i % c) / (c - 1) * 2 - 1, z = Math.floor(i / c) / (c - 1) * 2 - 1; return [x, 0.3 * Math.sin(x * 3.4 + 1) * Math.cos(z * 2.8) + 0.13 * Math.sin(x * 8 + z * 5), z]; },
  // a double helix: two lines of evidence
  research: (i, n, r) => { const t = i / n, a = t * TAU * 2.4 + (i % 2) * Math.PI, rung = i % 12 === 0 ? r(1) : 1; return [Math.cos(a) * 0.5 * rung, t * 2 - 1, Math.sin(a) * 0.5 * rung]; },
  // a ring that comes back on itself: build, use, improve
  products: (i, n, r) => { const a = (i / n) * TAU, b = i * 2.39996, w = 0.27; return [Math.cos(a) * (0.72 + w * Math.cos(b)), w * Math.sin(b) + r(1) * 0.01, Math.sin(a) * (0.72 + w * Math.cos(b))]; },
};

function makeFigure(id: ModeId): Point[] {
  let seed = 41;
  return Array.from({ length: POINTS }, (_, i) => {
    const values = Array.from({ length: 9 }, () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; });
    return figures[id](i, POINTS, (k) => values[k]);
  });
}

/** Jabady AI's presence: one cloud of points that regroups into the figure of the chosen mode. */
export default function ThinkingForm({ focus, light = false, pauseLabel, playLabel }: { focus: ModeId; light?: boolean; pauseLabel: string; playLabel: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useRef<Point[] | null>(null);
  const clock = useRef(0);
  const [moves, setMoves] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMoves(!reduce.matches);
    update();
    reduce.addEventListener('change', update);
    return () => reduce.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const target = makeFigure(focus), animate = moves && playing;
    // Paused or reduced motion: show the chosen figure at once instead of travelling to it.
    if (!points.current || !animate) points.current = target.map((p) => [...p] as Point);
    const now3d = points.current;
    let frame = 0, last = 0, visible = false;
    const draw = () => {
      const size = canvas.width, t = clock.current, ca = Math.cos(t * 0.22 + 0.5), sa = Math.sin(t * 0.22 + 0.5), ct = Math.cos(0.42), st = Math.sin(0.42);
      ctx.clearRect(0, 0, size, size);
      for (let i = 0; i < POINTS; i++) {
        const [x, y, z] = now3d[i], rx = x * ca - z * sa, rz = x * sa + z * ca, ry = y * ct - rz * st, depth = y * st + rz * ct;
        const k = 1 / (2.9 - depth), pulse = 0.5 + 0.5 * Math.sin(t * 1.6 - Math.hypot(x, y, z) * 5);
        ctx.globalAlpha = Math.min(1, 0.22 + (depth + 1) * 0.3 + pulse * 0.2);
        ctx.fillStyle = i % 9 === 0 ? (light ? '#a8741a' : '#ffe2ae') : i % 4 === 0 ? (light ? '#081426' : '#ffffff') : light ? '#1b57cf' : '#35d9dd';
        ctx.beginPath();
        ctx.arc(size * (0.5 + rx * k * 1.08), size * (0.5 + -ry * k * 1.08), size * (0.0042 + pulse * 0.0016) * k * 2.2, 0, 7);
        ctx.fill();
      }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 30) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      clock.current += dt;
      last = now;
      for (let i = 0; i < POINTS; i++) {
        const ease = 1 - Math.exp(-dt * (2.2 + (i % 7) * 0.5)); // points arrive in a loose order
        for (let a = 0; a < 3; a++) now3d[i][a] += (target[i][a] - now3d[i][a]) * ease;
      }
      draw();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (animate && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => { canvas.width = canvas.height = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)); draw(); });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', run);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', run); };
  }, [focus, light, moves, playing]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <canvas ref={canvasRef} aria-hidden className="size-full" />
      {moves && (
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? pauseLabel : playLabel} title={playing ? pauseLabel : playLabel}
          className="absolute bottom-0 left-0 grid size-11 place-items-center rounded-full opacity-75 hover:bg-current/10 hover:opacity-100">
          {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
        </button>
      )}
    </div>
  );
}
