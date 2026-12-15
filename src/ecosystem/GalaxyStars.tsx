'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import shape from './galaxy-shape.json';

const STARS = 620;
/** Seconds for one turn at the disk's edge. Inner stars go round faster, as they do in a real galaxy. */
const EDGE_TURN = 420;

type Star = { r: number; a: number; size: number; light: number; beat: number; colour: string };

/** The same stars on every visit, so the picture never jumps between pages. */
function makeStars(): Star[] {
  let seed = 77;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: STARS }, () => {
    const r = 0.06 + 0.9 * Math.pow(rand(), 0.8);
    return {
      r, a: rand() * Math.PI * 2, size: 0.5 + Math.pow(rand(), 6) * 1.1, light: 0.35 + rand() * 0.65, beat: rand() * 6.28,
      colour: r < 0.3 ? '#ffe9c4' : rand() < 0.12 ? '#35d9dd' : '#d5ecff',
    };
  });
}

/**
 * Stars that slowly orbit over the still galaxy image, plus a button to stop them.
 * Nothing moves for visitors who ask for reduced motion or data saving, when the
 * hero is off screen, or in a background tab.
 */
export default function GalaxyStars({ pauseLabel, playLabel, children }: { pauseLabel: string; playLabel: string; children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowed(!reduce.matches && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    update();
    reduce.addEventListener('change', update);
    return () => reduce.removeEventListener('change', update);
  }, []);

  const clock = useRef(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !allowed) return;
    const stars = makeStars();
    const cos = Math.cos(shape.angle), sin = Math.sin(shape.angle);
    let frame = 0, last = 0, visible = true;

    const draw = () => {
      const scale = canvas.width / shape.width, dot = Math.max(1, canvas.width / 1100);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const a = s.a + (clock.current * 2 * Math.PI) / (EDGE_TURN * s.r);
        const u = s.r * shape.radius * Math.cos(a), v = s.r * shape.radius * Math.sin(a) * shape.tilt;
        ctx.globalAlpha = s.light * (0.75 + 0.25 * Math.sin(clock.current * 0.9 + s.beat)) * Math.min(1, (1 - s.r) * 5);
        ctx.fillStyle = s.colour;
        ctx.beginPath();
        ctx.arc((shape.width / 2 + u * cos - v * sin) * scale, (shape.height / 2 + u * sin + v * cos) * scale, s.size * dot, 0, 7);
        ctx.fill();
      }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return; // about 30 frames a second is plenty at this speed
      clock.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', run);
    };
  }, [allowed, playing]);

  return (
    <>
      <div aria-hidden className="galaxy-art">
        {children}
        {allowed && <canvas ref={canvasRef} className="absolute inset-0 size-full" />}
      </div>
      {allowed && (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? pauseLabel : playLabel}
          title={playing ? pauseLabel : playLabel}
          className="absolute bottom-3 left-3 z-20 flex size-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white sm:left-5"
        >
          {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
        </button>
      )}
    </>
  );
}
