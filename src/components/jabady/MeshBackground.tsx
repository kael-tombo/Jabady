'use client';

import { useEffect, useRef } from 'react';

/**
 * Jabady Mesh Background — Subtle WebGL mesh that reacts to mouse movement
 * with a 1.5s lag (simulating "observation" behavior)
 * Uses Canvas 2D for performance (no Three.js dependency)
 */
export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 }); // normalized
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Check for fine pointer (only show on desktop)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio > 1 ? 2 : 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio > 1 ? 2 : 1);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Create mesh nodes
    const cols = 12;
    const rows = 8;
    const nodes: { x: number; y: number; baseX: number; baseY: number; vx: number; vy: number }[] = [];

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i / (cols - 1)) * canvas.width;
        const y = (j / (rows - 1)) * canvas.height;
        nodes.push({ x, y, baseX: x, baseY: y, vx: 0, vy: 0 });
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    if (hasFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const animate = () => {
      // Smooth mouse tracking with 1.5s lag (observation behavior)
      const lag = 0.02; // ~1.5s at 60fps
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * lag;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * lag;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x * canvas.width;
      const my = mouseRef.current.y * canvas.height;

      // Update node positions with subtle mouse influence
      nodes.forEach((node) => {
        const dx = mx - node.baseX;
        const dy = my - node.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = canvas.width * 0.3;
        const influence = Math.max(0, 1 - dist / maxDist);

        const targetX = node.baseX + dx * influence * 0.05;
        const targetY = node.baseY + dy * influence * 0.05;

        node.vx += (targetX - node.x) * 0.03;
        node.vy += (targetY - node.y) * 0.03;
        node.vx *= 0.92;
        node.vy *= 0.92;
        node.x += node.vx;
        node.y += node.vy;
      });

      // Draw connections
      ctx.strokeStyle = 'rgba(0, 184, 255, 0.04)';
      ctx.lineWidth = 0.5;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        // Connect to neighbors
        const col = i % rows;
        const row = Math.floor(i / rows);

        // Right neighbor
        if (row < cols - 1) {
          const rightIdx = (row + 1) * rows + col;
          if (rightIdx < nodes.length) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(nodes[rightIdx].x, nodes[rightIdx].y);
            ctx.stroke();
          }
        }

        // Bottom neighbor
        if (col < rows - 1) {
          const bottomIdx = row * rows + col + 1;
          if (bottomIdx < nodes.length) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(nodes[bottomIdx].x, nodes[bottomIdx].y);
            ctx.stroke();
          }
        }

        // Draw node dot (only near mouse for subtlety)
        const distToMouse = Math.sqrt((node.x - mx) ** 2 + (node.y - my) ** 2);
        if (distToMouse < canvas.width * 0.2) {
          const alpha = Math.max(0, 0.15 * (1 - distToMouse / (canvas.width * 0.2)));
          ctx.fillStyle = `rgba(0, 184, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      if (hasFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}
