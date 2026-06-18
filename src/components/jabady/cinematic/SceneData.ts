'use client';

import { useRef, useMemo } from 'react';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';
import type { TransitionState } from './usePageTransition';
import type { ZoneId } from './ZoneStore';

/**
 * SceneDataContext — Shared ref-based data bridge for the 3D scene
 *
 * Problem: React props don't update at 60fps. Data like cursor position,
 * civet world position, and transition state needs to flow between
 * components inside the R3F Canvas at frame rate.
 *
 * Solution: This context provides shared refs that any component inside
 * the Canvas can read/write in their useFrame loops. No React re-renders
 * needed — everything is ref-based for zero overhead.
 *
 * Usage:
 * 1. Scene creates the data object via useSceneData()
 * 2. SceneDataBridge writes to it every frame (cursor, civet position, etc.)
 * 3. ForestEnvironment, AbstractCivet, etc. read from it in their useFrame
 */

export interface SceneData {
  /** Cursor position in normalized 0-1 coords */
  cursor: { x: number; y: number };
  /** Whether cursor is fine-pointer (not touch) */
  hasCursor: boolean;
  /** Civet world position (updated by AbstractCivet, read by terrain) */
  civetWorldPos: { x: number; y: number; z: number };
  /** Civet speed (pixels/frame, smoothed) */
  civetSpeed: number;
  /** Current scroll progress 0-1 */
  scrollProgress: number;
  /** Current section ID */
  currentSection: string;
  /** Page transition state */
  transition: TransitionState;
  /** Scroll velocity for velocity-reactive effects */
  scrollVelocity: number;
  /** Previous zone ID during transitions (for visibility logic) */
  previousZone: ZoneId | null;
}

export function useSceneData(): React.MutableRefObject<SceneData> {
  return useRef<SceneData>({
    cursor: { x: 0.5, y: 0.5 },
    hasCursor: false,
    civetWorldPos: { x: 0, y: 0, z: 0 },
    civetSpeed: 0,
    scrollProgress: 0,
    currentSection: 'hero',
    transition: {
      isTransitioning: false,
      phase: 'idle',
      progress: 0,
      startTime: 0,
      direction: 'forward',
    },
    scrollVelocity: 0,
    previousZone: null,
  });
}
