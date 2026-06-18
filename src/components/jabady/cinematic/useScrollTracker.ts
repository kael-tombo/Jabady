'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * useScrollTracker — Enhanced with GSAP ScrollTrigger integration
 *
 * Provides real-time scroll state for the 3D scene:
 * - progress: 0-1 normalized page scroll
 * - speed: pixels per frame (smoothed)
 * - direction: 'up' | 'down' | 'idle'
 * - velocity: normalized velocity (-1 to 1)
 * - section: which content section is currently dominant
 * - sectionProgress: 0-1 progress within the current section
 *
 * GSAP ScrollTrigger maps section boundaries to animation triggers,
 * giving the civet precise per-section behavior without manual offsets.
 */
export interface ScrollState {
  progress: number;
  speed: number;
  direction: 'up' | 'down' | 'idle';
  velocity: number;
  section: string;
  sectionProgress: number;
  /** Raw GSAP scroll trigger progress values per section */
  sectionTriggers: Record<string, number>;
}

/** Named sections matching the homepage layout */
const SECTION_IDS = [
  'hero',
  'trust',
  'problem',
  'value',
  'services',
  'automation',
  'ai-capabilities',
  'solutions',
  'testimonials',
  'industries',
  'process',
  'impact',
  'case-studies',
  'roi-calculator',
  'faq',
  'conversion',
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

      // Section is "active" when its top is near the viewport top
      const triggerProgress = Math.max(0, Math.min(1,
        (viewportHeight - sectionTop) / (sectionHeight + viewportHeight * 0.5)
      ));
      sectionTriggers[id] = triggerProgress;

      // The dominant section is the one whose top is closest to 30% viewport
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
    let rafId = 0;

    const tick = () => {
      // Skip expensive DOM queries when tab is not visible
      if (!document.hidden) {
        update();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // Initialize GSAP ScrollTrigger for section-based animations
    let gsapCleanup: (() => void) | null = null;

    const initGSAP = async () => {
      try {
        const gsapModule = await import('gsap');
        const scrollTriggerModule = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.default;

        gsap.registerPlugin(ScrollTrigger);
        gsapRef.current = gsap;

        // Create ScrollTrigger instances for each section
        // These provide smooth, interpolated progress values
        SECTION_IDS.forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;

          const trigger = ScrollTrigger.create({
            trigger: `#${id}`,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              // GSAP provides smooth progress values we can use
              if (stateRef.current.sectionTriggers[id] !== undefined) {
                stateRef.current.sectionTriggers[id] = self.progress;
              }
            },
          });
          triggersRef.current.push(trigger);
        });

        gsapCleanup = () => {
          triggersRef.current.forEach(t => t.kill());
          triggersRef.current = [];
          ScrollTrigger.getAll().forEach(t => t.kill());
        };
      } catch (e) {
        // GSAP not available — fall back to basic scroll tracking
        console.warn('GSAP ScrollTrigger not available, using basic scroll tracking');
      }
    };

    initGSAP();

    return () => {
      cancelAnimationFrame(rafId);
      if (gsapCleanup) gsapCleanup();
    };
  }, [update]);

  return stateRef;
}
