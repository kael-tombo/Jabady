'use client';

import { useEffect, useRef } from 'react';

/**
 * CivetPathEngine — Strategic pathing visualization
 *
 * When the civet moves, it leaves strategic "data pathway" traces:
 * - On scroll: 3-node Electric Blue paths along content hierarchy
 * - On page change: paths form at strategic transition points
 * - On card hover: path extends from civet to card (the hunt)
 * - Paths fade with 0.3s easing (scent dissipation)
 *
 * Max concurrent animations: 2
 * Max path lifetime: 0.8s
 */
export default function CivetPathEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Active paths
    interface Path {
      nodes: { x: number; y: number }[];
      createdAt: number;
      duration: number; // max 800ms
      type: 'scroll' | 'hover' | 'section';
    }

    const paths: Path[] = [];
    const MAX_CONCURRENT = 2;
    const MAX_LIFETIME = 800;

    // Track scroll for path creation
    let lastScrollY = window.scrollY;
    let scrollAccumulator = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;
      scrollAccumulator += delta;

      // Create path every 150px of scroll
      if (scrollAccumulator > 150 && paths.length < MAX_CONCURRENT) {
        scrollAccumulator = 0;

        // Find nearest section heading for strategic pathing
        const headings = document.querySelectorAll('h2, h3, section[id]');
        let targetX = window.innerWidth * 0.15;
        let targetY = window.innerHeight * 0.4;

        headings.forEach(h => {
          const rect = h.getBoundingClientRect();
          if (rect.top > 0 && rect.top < window.innerHeight * 0.7) {
            targetX = rect.left + 10;
            targetY = rect.top + rect.height / 2;
          }
        });

        // 3-node path along content hierarchy
        const startX = targetX - 30 + Math.random() * 10;
        const startY = targetY - 20 + Math.random() * 10;

        paths.push({
          nodes: [
            { x: startX, y: startY },
            { x: startX + 15, y: startY + 8 },
            { x: targetX, y: targetY },
          ],
          createdAt: performance.now(),
          duration: MAX_LIFETIME,
          type: 'scroll',
        });
      }
    };

    // Track card hover for "hunt" paths
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest('.card-hover, .card-magnetic, [data-cursor="pointer"]');
      if (card && paths.length < MAX_CONCURRENT) {
        const rect = card.getBoundingClientRect();
        const cx = rect.left;
        const cy = rect.top + rect.height / 2;

        paths.push({
          nodes: [
            { x: cx - 20, y: cy - 5 },
            { x: cx - 8, y: cy },
            { x: cx, y: cy },
          ],
          createdAt: performance.now(),
          duration: 600,
          type: 'hover',
        });
      }
    };

    // Throttled scroll
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const throttledScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 40);
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true, capture: true });

    // ─── Animation Loop ──────────────────────────────────────
    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and render paths
      for (let i = paths.length - 1; i >= 0; i--) {
        const path = paths[i];
        const age = time - path.createdAt;

        if (age > path.duration) {
          paths.splice(i, 1);
          continue;
        }

        const progress = age / path.duration;
        const opacity = 0.15 * (1 - progress);

        // Draw path
        ctx.beginPath();
        ctx.moveTo(path.nodes[0].x, path.nodes[0].y);
        for (let j = 1; j < path.nodes.length; j++) {
          ctx.lineTo(path.nodes[j].x, path.nodes[j].y);
        }
        ctx.strokeStyle = `rgba(0, 184, 255, ${opacity})`;
        ctx.lineWidth = 0.3;
        ctx.stroke();

        // Draw path nodes
        path.nodes.forEach((node, j) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 184, 255, ${opacity * 1.5})`;
          ctx.fill();
        });

        // Hover paths get a brief glow pulse
        if (path.type === 'hover' && progress < 0.3) {
          const pulseAlpha = 0.08 * (1 - progress / 0.3);
          ctx.beginPath();
          ctx.arc(path.nodes[2].x, path.nodes[2].y, 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 184, 255, ${pulseAlpha})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(scrollTimeout);
      window.removeEventListener('scroll', throttledScroll);
      document.removeEventListener('mouseenter', handleMouseEnter, { capture: true });
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[4]"
      aria-hidden="true"
    />
  );
}
