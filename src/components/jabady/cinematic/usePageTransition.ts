'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { getZoneForRoute } from './ZoneStore';
import { getMoodForPath } from './EnvironmentMood';

/**
 * usePageTransition — Detects route changes and triggers civet leap
 *
 * SINGLE SOURCE OF TRUTH for history.pushState monkey-patching.
 * Also triggers mood/zone updates on route change.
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

export interface RouteChangeCallbacks {
  onRouteChange?: (pathname: string) => void;
}

export function usePageTransition(callbacks?: RouteChangeCallbacks) {
  const transitionRef = useRef<TransitionState>({
    isTransitioning: false,
    phase: 'idle',
    progress: 0,
    startTime: 0,
    direction: 'forward',
  });

  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  const triggerTransition = useCallback((direction: 'forward' | 'back' = 'forward') => {
    transitionRef.current = {
      isTransitioning: true,
      phase: 'crouch',
      progress: 0,
      startTime: performance.now(),
      direction,
    };

    // Auto-reset after 1200ms — synchronized with zone transition duration
    setTimeout(() => {
      transitionRef.current.isTransitioning = false;
      transitionRef.current.phase = 'idle';
      transitionRef.current.progress = 0;
    }, 1200);
  }, []);

  useEffect(() => {
    // Handle route change — triggers civet leap + notifies callbacks
    const handleRouteChange = () => {
      triggerTransition('forward');
      const pathname = window.location.pathname;
      callbacksRef.current?.onRouteChange?.(pathname);
    };

    // Next.js App Router fires popstate on back/forward
    const handlePopState = () => {
      triggerTransition('back');
      const pathname = window.location.pathname;
      callbacksRef.current?.onRouteChange?.(pathname);
    };

    // SINGLE monkey-patch for history.pushState (no duplicates!)
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args) {
      originalPushState.apply(this, args);
      // Use setTimeout to let Next.js finish its internal state update
      setTimeout(handleRouteChange, 50);
    };

    history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      // Don't trigger full transition for replaceState (same page)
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
