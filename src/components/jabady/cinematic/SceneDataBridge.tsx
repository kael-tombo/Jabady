'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneData } from './SceneData';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';
import type { TransitionState } from './usePageTransition';

/**
 * SceneDataBridge — Writes live data into the shared SceneData ref every frame
 *
 * This is the central nervous system of the cinematic scene. It reads from
 * scroll/cursor/transition refs and writes into the shared SceneData ref
 * that all other components read from in their own useFrame loops.
 *
 * Runs at frame rate, zero React re-renders.
 */

interface BridgeProps {
  sceneData: React.MutableRefObject<SceneData>;
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
  transitionState: React.RefObject<TransitionState>;
  civetGroupRef: React.RefObject<THREE.Group | null>;
}

export default function SceneDataBridge({
  sceneData,
  scrollState,
  cursorState,
  transitionState,
  civetGroupRef,
}: BridgeProps) {
  // Pre-allocated vector to avoid per-frame allocation
  const _civetWorldPos = useMemo(() => new THREE.Vector3(), []);
  const _lastCivetPos = useMemo(() => new THREE.Vector3(), []);
  const _hasLastPos = useRef(false);

  useFrame((state, delta) => {
    const data = sceneData.current;
    const dt = Math.min(delta, 0.05);

    // ─── Cursor data ───────────────────────────────────────────────
    const cursor = cursorState.current;
    if (cursor) {
      data.cursor.x = cursor.x;
      data.cursor.y = cursor.y;
      data.hasCursor = true;
    }

    // ─── Scroll data ───────────────────────────────────────────────
    const scroll = scrollState.current;
    if (scroll) {
      data.scrollProgress = scroll.progress;
      data.currentSection = scroll.section;
      data.scrollVelocity = scroll.velocity;
    }

    // ─── Transition data ───────────────────────────────────────────
    const transition = transitionState.current;
    if (transition) {
      // Update transition progress based on elapsed time
      if (transition.isTransitioning) {
        const elapsed = performance.now() - transition.startTime;
        transition.progress = Math.min(1, elapsed / 800);

        if (elapsed < 200) transition.phase = 'crouch';
        else if (elapsed < 500) transition.phase = 'leap';
        else if (elapsed < 800) transition.phase = 'land';
      }
      data.transition = { ...transition };
    }

    // ─── Civet world position ──────────────────────────────────────
    const civetObj = civetGroupRef.current;
    if (civetObj) {
      civetObj.getWorldPosition(_civetWorldPos);
      data.civetWorldPos.x = _civetWorldPos.x;
      data.civetWorldPos.y = _civetWorldPos.y;
      data.civetWorldPos.z = _civetWorldPos.z;

      // Estimate speed
      if (_hasLastPos.current) {
        data.civetSpeed = _civetWorldPos.distanceTo(_lastCivetPos) / Math.max(dt, 0.001);
      }
      _lastCivetPos.copy(_civetWorldPos);
      _hasLastPos.current = true;
    }
  });

  // This component has no visual output
  return null;
}
