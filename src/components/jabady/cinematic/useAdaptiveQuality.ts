'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useAdaptiveQuality — Dynamic quality scaling based on performance
 *
 * v2 Enhancements:
 * - Mobile devices get a CSS gradient + particle overlay instead of 3D
 * - FPS monitoring auto-scales quality in real-time
 * - Detects touch devices, small screens, and low-end GPUs
 * - Provides isMobile flag for conditional rendering
 *
 * Quality tiers:
 * - HIGH: 55+ fps → Full post-processing, high-res geometry, 300 particles
 * - MEDIUM: 40-55 fps → Reduced post-processing, mid-res geometry, 150 particles
 * - LOW: Below 40 fps → No post-processing, low-res geometry, 60 particles
 */

export type QualityTier = 'high' | 'medium' | 'low';

export interface AdaptiveQualityState {
  tier: QualityTier;
  postProcessingEnabled: boolean;
  animationEnabled: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  /** On mobile, use CSS-only background instead of WebGL */
  useMobileFallback: boolean;
}

export function useAdaptiveQuality(): AdaptiveQualityState {
  const [state, setState] = useState<AdaptiveQualityState>(() => {
    if (typeof window === 'undefined') {
      return {
        tier: 'high',
        postProcessingEnabled: true,
        animationEnabled: true,
        isMobile: false,
        reducedMotion: false,
        useMobileFallback: false,
      };
    }

    const isMobile = window.innerWidth < 768 || !window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mobile: use CSS fallback (no WebGL) to preserve battery
    const useMobileFallback = isMobile;

    return {
      tier: isMobile ? 'low' : 'high',
      postProcessingEnabled: !isMobile && !reducedMotion,
      animationEnabled: !reducedMotion,
      isMobile,
      reducedMotion,
      useMobileFallback,
    };
  });

  const frameTimes = useRef<number[]>([]);
  const lastCheck = useRef(0);

  const measurePerformance = useCallback(() => {
    const now = performance.now();

    frameTimes.current.push(now);
    if (frameTimes.current.length > 60) {
      frameTimes.current = frameTimes.current.slice(-60);
    }

    if (now - lastCheck.current < 2000) return;
    lastCheck.current = now;

    if (frameTimes.current.length < 30) return;

    const times = frameTimes.current;
    const totalTime = times[times.length - 1] - times[0];
    const avgFrameTime = totalTime / (times.length - 1);
    const fps = 1000 / avgFrameTime;

    setState(prev => {
      // Mobile always stays on low or CSS fallback
      if (prev.useMobileFallback) return prev;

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
    if (state.reducedMotion || state.useMobileFallback) return;

    let rafId = 0;
    const tick = () => {
      measurePerformance();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [measurePerformance, state.reducedMotion, state.useMobileFallback]);

  return state;
}
