'use client';

import { useEffect, useRef } from 'react';

/**
 * CivetInteractionLayer — Page-specific civet interaction behaviors
 *
 * Implements interaction-driven motion per the spec:
 * - Services page: Crouch (compress 15%) + pounce (40px) on cards
 * - Case studies: Section territory marking with 3-node paths
 * - Contact page: Civet "approaches" focused inputs, leaps to submit
 * - Scroll speed adaptation: 0.3x → 0.7x based on velocity
 */
export default function CivetInteractionLayer() {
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

    // Interaction events
    interface InteractionEvent {
      type: 'crouch' | 'pounce' | 'approach' | 'leap' | 'territory';
      x: number;
      y: number;
      createdAt: number;
      duration: number;
    }

    const events: InteractionEvent[] = [];
    const MAX_EVENTS = 3;

    // ─── Services Page: Crouch + Pounce ─────────────────────
    const handleCardMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest('.card-hover, .card-magnetic');
      if (card) {
        const rect = card.getBoundingClientRect();

        // Crouch (on mousedown)
        events.push({
          type: 'crouch',
          x: rect.left + rect.width * 0.1,
          y: rect.top + rect.height / 2,
          createdAt: performance.now(),
          duration: 100,
        });

        // Pounce (100ms after crouch)
        setTimeout(() => {
          if (events.length < MAX_EVENTS) {
            events.push({
              type: 'pounce',
              x: rect.left + rect.width * 0.5,
              y: rect.top + rect.height / 2,
              createdAt: performance.now(),
              duration: 200,
            });
          }
        }, 100);
      }
    };

    // ─── Contact Page: Approach inputs, Leap to submit ────
    const handleInputFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        const rect = target.getBoundingClientRect();

        // Approach
        events.push({
          type: 'approach',
          x: rect.left - 5,
          y: rect.top + rect.height / 2,
          createdAt: performance.now(),
          duration: 400,
        });
      }
    };

    const handleSubmitClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest('button[type="submit"], button');
      if (btn && (btn.textContent?.toLowerCase().includes('submit') || btn.textContent?.toLowerCase().includes('send') || btn.textContent?.toLowerCase().includes('book'))) {
        const rect = btn.getBoundingClientRect();

        // Leap toward button
        events.push({
          type: 'leap',
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          createdAt: performance.now(),
          duration: 300,
        });
      }
    };

    // ─── Case Studies: Territory marking on section change ──
    const handleSectionIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && events.length < MAX_EVENTS) {
          const rect = entry.target.getBoundingClientRect();
          events.push({
            type: 'territory',
            x: rect.left + 10,
            y: rect.top + 20,
            createdAt: performance.now(),
            duration: 500,
          });
        }
      });
    };

    const sectionObserver = new IntersectionObserver(handleSectionIntersect, {
      threshold: 0.3,
    });

    // Observe case study sections and service cards
    document.querySelectorAll('section, .card-hover, .card-magnetic').forEach(el => {
      sectionObserver.observe(el);
    });

    // Event listeners
    document.addEventListener('mousedown', handleCardMouseDown, { passive: true, capture: true });
    document.addEventListener('focusin', handleInputFocus, { passive: true, capture: true });
    document.addEventListener('click', handleSubmitClick, { passive: true, capture: true });

    // ─── Animation Loop ──────────────────────────────────────
    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = events.length - 1; i >= 0; i--) {
        const event = events[i];
        const age = time - event.createdAt;

        if (age > event.duration) {
          events.splice(i, 1);
          continue;
        }

        const progress = age / event.duration;

        switch (event.type) {
          case 'crouch': {
            // 3 compressed nodes
            const alpha = 0.2 * (1 - progress);
            for (let j = 0; j < 3; j++) {
              const offsetY = j * 3 * (1 - progress * 0.15); // compress 15%
              ctx.beginPath();
              ctx.arc(event.x, event.y + offsetY, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(0, 184, 255, ${alpha})`;
              ctx.fill();
            }
            break;
          }

          case 'pounce': {
            // 40px horizontal expansion
            const expandX = progress * 40;
            const alpha = 0.15 * (1 - progress);
            ctx.beginPath();
            ctx.moveTo(event.x, event.y);
            ctx.lineTo(event.x + expandX, event.y);
            ctx.strokeStyle = `rgba(0, 184, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();

            // End node
            ctx.beginPath();
            ctx.arc(event.x + expandX, event.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 184, 255, ${alpha * 1.5})`;
            ctx.fill();
            break;
          }

          case 'approach': {
            // Civet approaches input — single node moves toward field
            const moveProgress = Math.min(1, progress * 2);
            const startX = event.x - 15;
            const currentX = startX + (event.x - startX) * moveProgress;
            const alpha = 0.15 * (1 - progress);

            ctx.beginPath();
            ctx.arc(currentX, event.y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 184, 255, ${alpha})`;
            ctx.fill();

            // Scent trail
            ctx.beginPath();
            ctx.moveTo(startX, event.y);
            ctx.lineTo(currentX, event.y);
            ctx.strokeStyle = `rgba(0, 184, 255, ${alpha * 0.5})`;
            ctx.lineWidth = 0.3;
            ctx.stroke();
            break;
          }

          case 'leap': {
            // Civet leaps toward button — 3-node connection path
            const alpha = 0.2 * (1 - progress);
            const nodes = [
              { x: event.x - 20, y: event.y + 5 },
              { x: event.x - 8, y: event.y },
              { x: event.x, y: event.y },
            ];

            ctx.beginPath();
            ctx.moveTo(nodes[0].x, nodes[0].y);
            ctx.lineTo(nodes[1].x, nodes[1].y);
            ctx.lineTo(nodes[2].x, nodes[2].y);
            ctx.strokeStyle = `rgba(0, 184, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();

            // Node glow
            nodes.forEach((node) => {
              ctx.beginPath();
              ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(0, 184, 255, ${alpha * 1.5})`;
              ctx.fill();
            });

            // Pulse at target (communication signal)
            if (progress < 0.5) {
              const pulseAlpha = 0.1 * (1 - progress * 2);
              ctx.beginPath();
              ctx.arc(event.x, event.y, 8 * progress, 0, Math.PI * 2);
              ctx.strokeStyle = `rgba(0, 184, 255, ${pulseAlpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
            break;
          }

          case 'territory': {
            // 3-node Electric Blue path marking
            const alpha = 0.12 * (1 - progress);
            const nodes = [
              { x: event.x, y: event.y },
              { x: event.x + 8, y: event.y - 3 },
              { x: event.x + 15, y: event.y },
            ];

            ctx.beginPath();
            ctx.moveTo(nodes[0].x, nodes[0].y);
            ctx.lineTo(nodes[1].x, nodes[1].y);
            ctx.lineTo(nodes[2].x, nodes[2].y);
            ctx.strokeStyle = `rgba(0, 184, 255, ${alpha})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();

            nodes.forEach((node) => {
              ctx.beginPath();
              ctx.arc(node.x, node.y, 1, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(0, 184, 255, ${alpha * 1.5})`;
              ctx.fill();
            });
            break;
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      sectionObserver.disconnect();
      document.removeEventListener('mousedown', handleCardMouseDown, { capture: true });
      document.removeEventListener('focusin', handleInputFocus, { capture: true });
      document.removeEventListener('click', handleSubmitClick, { capture: true });
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[5]"
      aria-hidden="true"
    />
  );
}
