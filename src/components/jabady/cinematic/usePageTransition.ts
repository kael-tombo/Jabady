'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

/**
 * usePageTransition — Detects route changes and triggers civet leap
 *
 * When the user navigates between pages (via Next.js router),
 * this hook fires a transition event that the 3D scene can react to.
 * The civet performs a "leap" animation:
 * - 0-200ms: Crouch (compress down)
 * - 200-500ms: Leap (launch upward and forward)
 * - 500-800ms: Land (settle at new position)
 *
 * The transition is communicated via a shared ref that the
 * AbstractCivet component reads in its animation loop.
 */

export interface TransitionState {
  isTransitioning: boolean;
  phase: 'idle' | 'crouch' | 'leap' | 'land';
  progress: number; // 0-1
  startTime: number;
  direction: 'forward' | 'back';
}

export function usePageTransition() {
  const transitionRef = useRef<TransitionState>({
    isTransitioning: false,
    phase: 'idle',
    progress: 0,
    startTime: 0,
    direction: 'forward',
  });

  const triggerTransition = useCallback((direction: 'forward' | 'back' = 'forward') => {
    transitionRef.current = {
      isTransitioning: true,
      phase: 'crouch',
      progress: 0,
      startTime: performance.now(),
      direction,
    };

    // Auto-reset after 800ms
    setTimeout(() => {
      transitionRef.current.isTransitioning = false;
      transitionRef.current.phase = 'idle';
      transitionRef.current.progress = 0;
    }, 800);
  }, []);

  useEffect(() => {
    // Listen for Next.js route changes
    const handleRouteChange = () => {
      triggerTransition('forward');
    };

    // Next.js App Router fires popstate on back/forward
    const handlePopState = () => {
      triggerTransition('back');
    };

    // Monkey-patch history.pushState and replaceState to detect navigations
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args) {
      originalPushState.apply(this, args);
      handleRouteChange();
    };

    history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      // Don't trigger for replaceState (same page)
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
      window.removeEventListener('popstate', handlePopState);
    };
  }, [triggerTransition]);

  return transitionRef;
}
