'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useAdaptiveQuality — Dynamic quality scaling based on performance
 *
 * Monitors frame rate and adjusts quality tier:
 * - HIGH: 55+ fps → Full post-processing, high-res geometry, 200 particles
 * - MEDIUM: 40-55 fps → Reduced post-processing, mid-res geometry, 100 particles
 * - LOW: Below 40 fps → No post-processing, low-res geometry, 40 particles, mobile fallback
 *
 * Also detects:
 * - Mobile/touch devices → Start at MEDIUM
 * - prefers-reduced-motion → Disable all animation (return LOW + disabled flag)
 */

export type QualityTier = 'high' | 'medium' | 'low';

export interface AdaptiveQualityState {
  tier: QualityTier;
  postProcessingEnabled: boolean;
  animationEnabled: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function useAdaptiveQuality(): AdaptiveQualityState {
  const [state, setState] = useState<AdaptiveQualityState>(() => {
    const isMobile = typeof window !== 'undefined'
      ? window.innerWidth < 768 || !window.matchMedia('(pointer: fine)').matches
      : false;
    const reducedMotion = typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

    return {
      tier: isMobile ? 'low' : 'high',
      postProcessingEnabled: !isMobile && !reducedMotion,
      animationEnabled: !reducedMotion,
      isMobile,
      reducedMotion,
    };
  });

  const frameTimes = useRef<number[]>([]);
  const lastCheck = useRef(0);

  const measurePerformance = useCallback(() => {
    const now = performance.now();

    frameTimes.current.push(now);
    // Keep only last 60 frames
    if (frameTimes.current.length > 60) {
      frameTimes.current = frameTimes.current.slice(-60);
    }

    // Check every 2 seconds
    if (now - lastCheck.current < 2000) return;
    lastCheck.current = now;

    if (frameTimes.current.length < 30) return;

    // Calculate average frame time
    const times = frameTimes.current;
    const totalTime = times[times.length - 1] - times[0];
    const avgFrameTime = totalTime / (times.length - 1);
    const fps = 1000 / avgFrameTime;

    setState(prev => {
      let newTier = prev.tier;

      if (fps < 35 && prev.tier !== 'low') {
        newTier = 'low';
      } else if (fps < 48 && prev.tier === 'high') {
        newTier = 'medium';
      } else if (fps > 55 && prev.tier === 'low') {
        newTier = 'medium';
      } else if (fps > 58 && prev.tier === 'medium' && !prev.isMobile) {
        newTier = 'high';
      }

      if (newTier === prev.tier) return prev;

      return {
        ...prev,
        tier: newTier,
        postProcessingEnabled: newTier !== 'low' && !prev.reducedMotion,
      };
    });
  }, []);

  useEffect(() => {
    if (state.reducedMotion) return;

    let rafId = 0;
    const tick = () => {
      measurePerformance();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [measurePerformance, state.reducedMotion]);

  return state;
}
