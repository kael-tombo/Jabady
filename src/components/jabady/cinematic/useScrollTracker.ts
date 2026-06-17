'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * useScrollTracker — Provides real-time scroll state for 3D scene
 *
 * Tracks:
 * - scrollProgress: 0-1 normalized page scroll
 * - scrollSpeed: pixels per frame (smoothed)
 * - scrollDirection: 'up' | 'down' | 'idle'
 * - scrollVelocity: normalized velocity (-1 to 1)
 */
export interface ScrollState {
  progress: number;
  speed: number;
  direction: 'up' | 'down' | 'idle';
  velocity: number;
}

export function useScrollTracker() {
  const stateRef = useRef<ScrollState>({
    progress: 0,
    speed: 0,
    direction: 'idle',
    velocity: 0,
  });

  const lastScrollY = useRef(0);
  const smoothedSpeed = useRef(0);

  const update = useCallback(() => {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const rawSpeed = Math.abs(scrollY - lastScrollY.current);

    // Exponential smoothing
    smoothedSpeed.current = smoothedSpeed.current * 0.85 + rawSpeed * 0.15;

    const direction = scrollY > lastScrollY.current
      ? 'down'
      : scrollY < lastScrollY.current
        ? 'up'
        : 'idle';

    stateRef.current = {
      progress: maxScroll > 0 ? scrollY / maxScroll : 0,
      speed: smoothedSpeed.current,
      direction,
      velocity: direction === 'down'
        ? Math.min(1, smoothedSpeed.current / 50)
        : direction === 'up'
          ? -Math.min(1, smoothedSpeed.current / 50)
          : 0,
    };

    lastScrollY.current = scrollY;
  }, []);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      update();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [update]);

  return stateRef;
}
