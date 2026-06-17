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
    rawX: window.innerWidth / 2,
    rawY: window.innerHeight / 2,
    isOverCTA: false,
    targetElement: null,
  });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      stateRef.current.rawX = e.clientX;
      stateRef.current.rawY = e.clientY;
      stateRef.current.x = e.clientX / window.innerWidth;
      stateRef.current.y = e.clientY / window.innerHeight;

      // Check if cursor is over a CTA or key heading
      const target = e.target as HTMLElement;
      const cta = target.closest(
        'a[href="/book-consultation"], button[type="submit"], .btn-jabady, h1, h2, [data-cursor="pointer"]'
      );
      stateRef.current.isOverCTA = !!cta;
      stateRef.current.targetElement = cta as HTMLElement | null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return stateRef;
}
