'use client';

import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';

/**
 * useScrollTracker — Lenis-powered inertia scroll + GSAP ScrollTrigger
 *
 * Integrates Lenis for buttery-smooth, inertia-based scrolling
 * with deceleration that makes the 3D experience feel cinematic.
 *
 * Provides real-time scroll state for the 3D scene:
 * - progress: 0-1 normalized page scroll
 * - speed: pixels per frame (smoothed)
 * - direction: 'up' | 'down' | 'idle'
 * - velocity: normalized velocity (-1 to 1)
 * - section: which content section is currently dominant
 * - sectionProgress: 0-1 progress within the current section
 * - sectionTriggers: GSAP ScrollTrigger progress values
 */
export interface ScrollState {
  progress: number;
  speed: number;
  direction: 'up' | 'down' | 'idle';
  velocity: number;
  section: string;
  sectionProgress: number;
  sectionTriggers: Record<string, number>;
}

/** Named sections matching the homepage layout */
const SECTION_IDS = [
  'hero', 'trust', 'problem', 'value', 'services',
  'automation', 'ai-capabilities', 'solutions', 'testimonials',
  'industries', 'process', 'impact', 'case-studies',
  'roi-calculator', 'faq', 'conversion',
];

export function useScrollTracker() {
  const stateRef = useRef<ScrollState>({
    progress: 0,
    speed: 0,
    direction: 'idle',
    velocity: 0,
    section: 'hero',
    sectionProgress: 0,
    sectionTriggers: {},
  });

  const lastScrollY = useRef(0);
  const smoothedSpeed = useRef(0);
  const gsapRef = useRef<any>(null);
  const triggersRef = useRef<any[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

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

    // Determine current section by DOM visibility
    let currentSection = 'hero';
    let sectionProgress = 0;
    const sectionTriggers: Record<string, number> = {};

    SECTION_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;

      const triggerProgress = Math.max(0, Math.min(1,
        (viewportHeight - sectionTop) / (sectionHeight + viewportHeight * 0.5)
      ));
      sectionTriggers[id] = triggerProgress;

      if (sectionTop < viewportHeight * 0.4 && sectionTop + sectionHeight > viewportHeight * 0.2) {
        currentSection = id;
        sectionProgress = Math.max(0, Math.min(1,
          (viewportHeight * 0.3 - sectionTop) / sectionHeight
        ));
      }
    });

    stateRef.current = {
      progress: maxScroll > 0 ? scrollY / maxScroll : 0,
      speed: smoothedSpeed.current,
      direction,
      velocity: direction === 'down'
        ? Math.min(1, smoothedSpeed.current / 50)
        : direction === 'up'
          ? -Math.min(1, smoothedSpeed.current / 50)
          : 0,
      section: currentSection,
      sectionProgress,
      sectionTriggers,
    };

    lastScrollY.current = scrollY;
  }, []);

  useEffect(() => {
    // ─── Initialize Lenis smooth scroll ────────────────────────
    const lenis = new Lenis({
      duration: 1.2,           // Duration of the scroll animation
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    // Lenis rAF loop — drives both Lenis and our scroll state
    let rafId = 0;

    const tick = (time: number) => {
      lenis.raf(time);
      if (!document.hidden) {
        update();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // Sync GSAP ScrollTrigger with Lenis
    let gsapCleanup: (() => void) | null = null;

    const initGSAP = async () => {
      try {
        const gsapModule = await import('gsap');
        const scrollTriggerModule = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.default;

        gsap.registerPlugin(ScrollTrigger);
        gsapRef.current = gsap;

        // Tell GSAP ScrollTrigger to use Lenis as the scroller
        lenis.on('scroll', ScrollTrigger.update);

        // Create ScrollTrigger instances for each section
        SECTION_IDS.forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;

          const trigger = ScrollTrigger.create({
            trigger: `#${id}`,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              if (stateRef.current.sectionTriggers[id] !== undefined) {
                stateRef.current.sectionTriggers[id] = self.progress;
              }
            },
          });
          triggersRef.current.push(trigger);
        });

        gsapCleanup = () => {
          // Only kill triggers created by this hook (stored in triggersRef)
          triggersRef.current.forEach(t => t.kill());
          triggersRef.current = [];
        };
      } catch (e) {
        console.warn('GSAP ScrollTrigger not available, using basic scroll tracking');
      }
    };

    initGSAP();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (gsapCleanup) gsapCleanup();
    };
  }, [update]);

  return stateRef;
}
