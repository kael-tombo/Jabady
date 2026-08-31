'use client';

import { useEffect, useRef } from 'react';

/**
 * CustomCursor v2 — Expanding reticle/crosshair with Electric Blue glow
 *
 * Features:
 * - Central dot + expanding ring reticle on hover
 * - 5-dot trailing particles with decreasing opacity
 * - Glow effect intensifies on interactive elements
 * - Only activates on fine-pointer devices (mouse/trackpad)
 * - Respects prefers-reduced-motion
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const trailPositions = useRef<{ x: number; y: number }[]>(
    Array.from({ length: 5 }, () => ({ x: -100, y: -100 }))
  );
  const isHovering = useRef(false);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // ─── Create trail dots ──────────────────────────────
    const trailContainer = document.createElement('div');
    trailContainer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement('div');
      Object.assign(dot.style, {
        width: '4px', height: '4px', position: 'fixed', top: '0', left: '0',
        borderRadius: '50%', background: '#06B6D4', pointerEvents: 'none',
        zIndex: '99998', willChange: 'transform', opacity: `${0.12 - i * 0.02}`,
        transition: 'opacity 0.3s ease',
      });
      trailContainer.appendChild(dot);
      trailRefs.current.push(dot);
    }
    document.body.appendChild(trailContainer);

    // ─── Create ring reticle ────────────────────────────
    const ring = document.createElement('div');
    Object.assign(ring.style, {
      width: '32px', height: '32px', position: 'fixed', top: '0', left: '0',
      borderRadius: '50%', pointerEvents: 'none', zIndex: '99998',
      willChange: 'transform',
      border: '1.5px solid rgba(245, 166, 35, 0.4)',
      transition: 'width 0.3s cubic-bezier(0.22, 0.68, 0, 1.0), height 0.3s cubic-bezier(0.22, 0.68, 0, 1.0), border-color 0.3s ease, box-shadow 0.3s ease',
    });
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    ringRef.current = ring;

    // ─── Create center dot ──────────────────────────────
    const cursor = document.createElement('div');
    Object.assign(cursor.style, {
      width: '6px', height: '6px', position: 'fixed', top: '0', left: '0',
      borderRadius: '50%', background: '#06B6D4', pointerEvents: 'none',
      zIndex: '99999', willChange: 'transform',
      boxShadow: '0 0 8px rgba(245, 166, 35, 0.6)',
      transition: 'width 0.25s cubic-bezier(0.22, 0.68, 0, 1.0), height 0.25s cubic-bezier(0.22, 0.68, 0, 1.0), background 0.25s ease, box-shadow 0.25s ease',
    });
    cursor.className = 'jabady-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === 'A' || target.tagName === 'BUTTON' ||
        target.closest('a') || target.closest('button') ||
        target.closest('[role="button"]') || target.closest('input') ||
        target.closest('textarea') || target.closest('select') ||
        target.closest('[data-cursor="pointer"]') || target.closest('.card-hover') ||
        target.closest('.card-magnetic') || target.closest('.glass-card');

      if (isClickable && !isHovering.current) {
        isHovering.current = true;
        // Expand ring
        ring.style.width = '48px';
        ring.style.height = '48px';
        ring.style.borderColor = 'rgba(245, 166, 35, 0.8)';
        ring.style.boxShadow = '0 0 16px rgba(245, 166, 35, 0.3)';
        // Shrink center dot to a small point
        cursor.style.width = '3px';
        cursor.style.height = '3px';
        cursor.style.background = 'rgba(245, 166, 35, 0.9)';
        cursor.style.boxShadow = '0 0 12px rgba(245, 166, 35, 0.8)';
      } else if (!isClickable && isHovering.current) {
        isHovering.current = false;
        // Collapse ring back
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'rgba(245, 166, 35, 0.4)';
        ring.style.boxShadow = 'none';
        // Restore center dot
        cursor.style.width = '6px';
        cursor.style.height = '6px';
        cursor.style.background = '#06B6D4';
        cursor.style.boxShadow = '0 0 8px rgba(245, 166, 35, 0.6)';
      }
    };

    const animate = () => {
      // Center dot follows cursor directly
      if (cursorRef.current) {
        const s = isHovering.current ? 1.5 : 3;
        cursorRef.current.style.transform = `translate(${mousePos.current.x - s}px, ${mousePos.current.y - s}px)`;
      }

      // Ring follows with slight lag for elastic feel
      const ringLerp = 0.15;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ringLerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ringLerp;
      if (ringRef.current) {
        const rw = isHovering.current ? 24 : 16;
        ringRef.current.style.transform = `translate(${ringPos.current.x - rw}px, ${ringPos.current.y - rw}px)`;
      }

      // Trail follows with increasing delay
      trailPositions.current.forEach((pos, i) => {
        const prev = i === 0 ? mousePos.current : trailPositions.current[i - 1];
        const lerp = 0.12 - i * 0.015;
        pos.x += (prev.x - pos.x) * lerp;
        pos.y += (prev.y - pos.y) * lerp;

        const trail = trailRefs.current[i];
        if (trail) {
          trail.style.transform = `translate(${pos.x - 2}px, ${pos.y - 2}px)`;
        }
      });

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
      cursor.remove();
      ring.remove();
      trailContainer.remove();
    };
  }, []);

  return null;
}
