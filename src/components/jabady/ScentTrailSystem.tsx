'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * ScentTrailSystem — Electric Blue paths that form and dissipate
 * 
 * When user scrolls:
 * - 0-100ms: Single Electric Blue node appears at viewport edge
 * - 100-200ms: Node extends into 3-node path (15px length)
 * - 200-300ms: Path dissolves with 0.2s easing (scent dissipation)
 * 
 * On hover over interactive elements:
 * - 0-50ms: 2px "trail" forms (Electric Blue, 10% opacity)
 * - 50-100ms: Trail fades with 0.3s easing
 */
export default function ScentTrailSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const trailsRef = useRef<{
    x: number; y: number; nodes: { x: number; y: number }[];
    createdAt: number; duration: number; opacity: number;
  }[]>([]);
  const lastScrollY = useRef(0);
  const scrollDirection = useRef<'up' | 'down'>('down');

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (Math.abs(delta) > 50) {
        scrollDirection.current = delta > 0 ? 'down' : 'up';
        lastScrollY.current = currentScrollY;

        // Create scent trail at viewport edge
        const edgeY = scrollDirection.current === 'down' ? 0 : canvas.height;
        const x = Math.random() * canvas.width;

        // 3-node path (15px length)
        const direction = scrollDirection.current === 'down' ? 1 : -1;
        const nodes = [
          { x, y: edgeY },
          { x: x + (Math.random() - 0.5) * 8, y: edgeY + direction * 7 },
          { x: x + (Math.random() - 0.5) * 4, y: edgeY + direction * 15 },
        ];

        trailsRef.current.push({
          x, y: edgeY, nodes,
          createdAt: Date.now(),
          duration: 600, // 0.2s easing + 0.4s dissolve
          opacity: 0.15,
        });

        // Limit active trails
        if (trailsRef.current.length > 8) {
          trailsRef.current = trailsRef.current.slice(-8);
        }
      }
    };

    // Throttled scroll handler
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const throttledScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 50);
    };
    window.addEventListener('scroll', throttledScroll, { passive: true });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();

      trailsRef.current = trailsRef.current.filter(trail => {
        const age = now - trail.createdAt;
        if (age > trail.duration) return false;

        const progress = age / trail.duration;
        const opacity = trail.opacity * (1 - progress);

        // Draw 3-node path
        if (trail.nodes.length >= 3) {
          // Phase 1: Path draws in (0-33%)
          // Phase 2: Path visible (33-66%)
          // Phase 3: Path dissolves (66-100%)

          const drawProgress = Math.min(1, progress * 3);
          const nodesToDraw = Math.ceil(drawProgress * 3);

          ctx.beginPath();
          ctx.moveTo(trail.nodes[0].x, trail.nodes[0].y);

          for (let i = 1; i < nodesToDraw && i < trail.nodes.length; i++) {
            ctx.lineTo(trail.nodes[i].x, trail.nodes[i].y);
          }

          ctx.strokeStyle = `rgba(0, 184, 255, ${opacity})`;
          ctx.lineWidth = 0.3;
          ctx.stroke();

          // Draw nodes as small dots
          for (let i = 0; i < nodesToDraw && i < trail.nodes.length; i++) {
            ctx.beginPath();
            ctx.arc(trail.nodes[i].x, trail.nodes[i].y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 184, 255, ${opacity * 1.5})`;
            ctx.fill();
          }
        }

        return true;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      window.removeEventListener('resize', resize);
      clearTimeout(scrollTimeout);
    };
  }, []);

  useEffect(() => {
    const cleanup = init();
    return () => {
      cancelAnimationFrame(rafRef.current);
      cleanup?.();
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[2]"
      aria-hidden="true"
    />
  );
}
