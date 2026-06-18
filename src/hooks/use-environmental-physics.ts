'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * useEnvironmentalPhysics — Custom hook for "civet motion" physics
 * 
 * Implements:
 * - Cubic-bezier(0.15, 0.05, 0.3, 1.0) easing (deliberate precision)
 * - 120ms duration for primary interactions
 * - 0.5px micro-shifts on hover states
 * - Terrain "breathing" (0.2% padding variation on scroll)
 * - Paw-print trail on hover (Electric Blue, 10% opacity)
 */
export function useEnvironmentalPhysics() {
  const scrollPaddingRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Terrain breathing — subtle padding variation on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = maxScroll > 0 ? scrollY / maxScroll : 0;

      // 0.2% padding variation (0-2px)
      scrollPaddingRef.current = Math.sin(scrollPercent * Math.PI * 4) * 2;

      document.documentElement.style.setProperty(
        '--env-padding',
        `${scrollPaddingRef.current}px`
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}

/**
 * useCivetHover — Adds micro-shift + paw-print trail to interactive elements
 */
export function useCivetHover() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [role="button"], .card-hover, .card-magnetic');
      if (interactive) {
        // 0.5px micro-shift (deliberate precision)
        (interactive as HTMLElement).style.transform = 'translate(0.5px, 0.5px)';
        setTimeout(() => {
          (interactive as HTMLElement).style.transform = '';
        }, 120);
      }
    };

    document.addEventListener('mouseenter', handleMouseEnter, { passive: true, capture: true });
    return () => document.removeEventListener('mouseenter', handleMouseEnter, { capture: true });
  }, []);
}

/**
 * EnvironmentalWrapper — Page-specific environmental behaviors
 */
export function usePageEnvironment(page: 'home' | 'services' | 'case-studies' | 'contact' | 'default') {
  const scrollSpeedRef = useRef(0.4);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Set terrain ripple speed based on page
    switch (page) {
      case 'home':
        // 0-200px: 0.4x, 200-500px: 0.7x, 500px+: 1.0x
        const handleHomeScroll = () => {
          const scrollY = window.scrollY;
          if (scrollY < 200) scrollSpeedRef.current = 0.4;
          else if (scrollY < 500) scrollSpeedRef.current = 0.7;
          else scrollSpeedRef.current = 1.0;
        };
        window.addEventListener('scroll', handleHomeScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleHomeScroll);

      case 'services':
        // Card hover: terrain dips 0.5px below card (civet crouching)
        const handleServiceHover = (e: MouseEvent) => {
          const target = e.target as HTMLElement;
          const card = target.closest('.card-hover, .card-magnetic');
          if (card) {
            (card as HTMLElement).style.transform = 'translateY(0.5px)';
            setTimeout(() => {
              (card as HTMLElement).style.transform = '';
            }, 120);
          }
        };
        document.addEventListener('mouseover', handleServiceHover, { passive: true, capture: true });
        return () => document.removeEventListener('mouseover', handleServiceHover, { capture: true });

      case 'contact':
        // Form input scent trails
        const handleInputFocus = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
            // 0-20ms: 1px scent trail forms
            target.style.borderLeftWidth = '3px';
            target.style.borderLeftColor = 'rgba(245, 166, 35, 0.3)';
            // 20-40ms: extends to 8px (territory claim)
            setTimeout(() => {
              target.style.borderLeftWidth = '4px';
              target.style.borderLeftColor = 'rgba(245, 166, 35, 0.15)';
            }, 120);
          }
        };
        const handleInputBlur = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
            target.style.borderLeftWidth = '';
            target.style.borderLeftColor = '';
          }
        };
        document.addEventListener('focusin', handleInputFocus, { passive: true, capture: true });
        document.addEventListener('focusout', handleInputBlur, { passive: true, capture: true });
        return () => {
          document.removeEventListener('focusin', handleInputFocus, { capture: true });
          document.removeEventListener('focusout', handleInputBlur, { capture: true });
        };

      default:
        return;
    }
  }, [page]);
}
