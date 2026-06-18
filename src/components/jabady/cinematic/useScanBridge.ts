'use client';

import { useEffect, useRef } from 'react';
import { useZoneStore } from './ZoneStore';

/**
 * useScanBridge — Wires DOM hover events to the 3D HoverScanEffect
 *
 * Problem: The HoverScanEffect component exists in the 3D scene but
 * isScanning is never set to true. There's no connection between
 * DOM hover events and the ZoneStore's scanning state.
 *
 * Solution: This hook listens for mouseenter/mouseleave on
 * interactive elements (cards, buttons, links with data-scan attributes)
 * and activates the scanning effect in the ZoneStore.
 *
 * Elements with data-scan="true" or common interactive selectors
 * will trigger the civet's scanning laser beam.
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
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Wait for DOM to be ready
    const initTimeout = setTimeout(() => {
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

      document.addEventListener('mouseenter', handleMouseEnter, true);
      document.addEventListener('mouseleave', handleMouseLeave, true);

      cleanupRef.current = () => {
        document.removeEventListener('mouseenter', handleMouseEnter, true);
        document.removeEventListener('mouseleave', handleMouseLeave, true);
      };
    }, 2000); // Delay to let pages render

    return () => {
      clearTimeout(initTimeout);
      cleanupRef.current?.();
    };
  }, [setScanning]);
}
