'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';

/**
 * CameraRig — Cinematic camera system
 *
 * Camera behavior:
 * - 3/4 rear-side angle tracking the civet at all times
 * - Gentle parallax from cursor movement
 * - Section-based angle shifts:
 *   - Hero (0-20%): Low angle for power
 *   - Services (20-50%): Slightly elevated
 *   - Deep (50%+): Return to cinematic
 * - Smooth damped follow with configurable lag
 */

interface CameraRigProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
}

export default function CameraRig({ scrollState, cursorState }: CameraRigProps) {
  const cameraPos = useRef(new THREE.Vector3(4, 3, 6));
  const cameraTarget = useRef(new THREE.Vector3(0, 0.7, 0));

  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const dt = Math.min(delta, 0.05);

    if (!scroll) return;

    const progress = scroll.progress;

    // ─── Base camera position ──────────────────────────────
    // Track the civet as it moves along the z-axis
    const civetZ = -progress * 40;
    const civetX = Math.sin(progress * Math.PI * 2) * 4 * 0.5;

    // Camera is offset from the civet: behind and to the side
    const baseX = civetX + 3.5 + Math.sin(progress * Math.PI) * 0.5;
    const baseY = 3.0 - progress * 0.3;
    const baseZ = civetZ + 6; // Behind the civet

    // ─── Section-based angle shifts ────────────────────────
    let angleOffsetY = 0;

    if (progress < 0.2) {
      angleOffsetY = -0.3; // Low angle for power
    } else if (progress < 0.5) {
      angleOffsetY = 0.2; // Slightly elevated
    } else {
      angleOffsetY = -0.15; // Cinematic
    }

    // ─── Cursor parallax ───────────────────────────────────
    const cursorParallaxX = cursor ? (cursor.x - 0.5) * 0.4 : 0;
    const cursorParallaxY = cursor ? (0.5 - cursor.y) * 0.2 : 0;

    // ─── Target positions ──────────────────────────────────
    const targetX = baseX + cursorParallaxX;
    const targetY = baseY + angleOffsetY + cursorParallaxY;
    const targetZ = baseZ;

    // ─── Smooth damped follow ──────────────────────────────
    const damping = 2.5;
    cameraPos.current.x += (targetX - cameraPos.current.x) * dt * damping;
    cameraPos.current.y += (targetY - cameraPos.current.y) * dt * damping;
    cameraPos.current.z += (targetZ - cameraPos.current.z) * dt * damping;

    // Look-at target follows civet
    cameraTarget.current.x += (civetX - cameraTarget.current.x) * dt * damping;
    cameraTarget.current.y += (0.7 - cameraTarget.current.y) * dt * damping;
    cameraTarget.current.z += (civetZ - cameraTarget.current.z) * dt * damping;

    // Apply to camera
    state.camera.position.copy(cameraPos.current);
    state.camera.lookAt(cameraTarget.current);
  });

  return null;
}
