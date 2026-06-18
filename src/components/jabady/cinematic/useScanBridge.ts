'use client';

import { useEffect, useRef } from 'react';
import { useZoneStore } from './ZoneStore';

/**
 * useScanBridge — Wires DOM hover events to the 3D HoverScanEffect
 *
 * When the user hovers interactive elements, this hook activates
 * the civet's scanning laser beam in the 3D scene.
 *
 * Uses MutationObserver to detect dynamically added elements
 * instead of a fragile setTimeout delay.
 */

const SCAN_SELECTORS = [
  '[data-scan="true"]',
  '[data-cursor="pointer"]',
  '.card-hover',
  '.card-magnetic',
  '.glass-card',
  '.gradient-border',
  'a:not([href^="#"])',
  'button',
].join(', ');

export function useScanBridge() {
  const setScanning = useZoneStore((s) => s.setScanning);
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target && target.closest(SCAN_SELECTORS)) {
        setScanning(true, target.closest(SCAN_SELECTORS) as HTMLElement);
      }
    };

    const handleMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target && target.closest(SCAN_SELECTORS)) {
        setScanning(false, null);
      }
    };

    // Attach listeners immediately (use capture for dynamically added elements)
    document.addEventListener('mouseover', handleMouseEnter, true);
    document.addEventListener('mouseout', handleMouseLeave, true);

    // MutationObserver watches for new interactive elements added to DOM
    observerRef.current = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            // Check if the new element itself is interactive
            if (node.matches?.(SCAN_SELECTORS)) {
              // Already covered by capture listeners, no action needed
            }
          }
        }
      }
    });

    observerRef.current.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      document.removeEventListener('mouseover', handleMouseEnter, true);
      document.removeEventListener('mouseout', handleMouseLeave, true);
      observerRef.current?.disconnect();
    };
  }, [setScanning]);
}
