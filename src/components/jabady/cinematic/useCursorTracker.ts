'use client';

import { useEffect, useRef } from 'react';

/**
 * useCursorTracker — Provides real-time cursor position for 3D scene
 *
 * Tracks:
 * - position: normalized (0-1) cursor position
 * - rawPosition: pixel coordinates
 * - isOverCTA: whether cursor is over a primary CTA or key heading
 * - targetElement: the DOM element the civet should "observe"
 *
 * SSR-safe: Initial values are safe defaults, no window access at import time.
 */
export interface CursorState {
  x: number;
  y: number;
  rawX: number;
  rawY: number;
  isOverCTA: boolean;
  targetElement: HTMLElement | null;
}

export function useCursorTracker() {
  const stateRef = useRef<CursorState>({
    x: 0.5,
    y: 0.5,
    rawX: 0,
    rawY: 0,
    isOverCTA: false,
    targetElement: null,
  });

  useEffect(() => {
    // Set initial raw position once client-side
    stateRef.current.rawX = window.innerWidth / 2;
    stateRef.current.rawY = window.innerHeight / 2;

    if (!window.matchMedia('(pointer: fine)').matches) return;

    // Cache window dimensions to avoid repeated property access
    let winW = window.innerWidth;
    let winH = window.innerHeight;

    const handleResize = () => {
      winW = window.innerWidth;
      winH = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      stateRef.current.rawX = e.clientX;
      stateRef.current.rawY = e.clientY;
      stateRef.current.x = e.clientX / winW;
      stateRef.current.y = e.clientY / winH;

      // Check if cursor is over a CTA or key heading
      const target = e.target as HTMLElement;
      const cta = target.closest(
        'a[href="/book-consultation"], button[type="submit"], .btn-jabady, h1, h2, [data-cursor="pointer"]'
      );
      stateRef.current.isOverCTA = !!cta;
      stateRef.current.targetElement = cta as HTMLElement | null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return stateRef;
}
