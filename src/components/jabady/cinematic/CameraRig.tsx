'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';

/**
 * CameraRig — Cinematic camera system
 *
 * Camera modes based on page section:
 * - Hero: Low angle, 3/4 rear-side tracking the civet
 * - Services/Data: Subtle top-down shift for strategic view
 * - Default: Gentle tracking with depth of field
 *
 * Cursor: Subtle parallax response
 * Scroll: Smooth follow with damped lag
 */

interface CameraRigProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
}

export default function CameraRig({ scrollState, cursorState }: CameraRigProps) {
  const cameraPos = useRef(new THREE.Vector3(3, 2.5, 5));
  const cameraTarget = useRef(new THREE.Vector3(0, 0.5, 0));

  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const dt = Math.min(delta, 0.05);

    if (!scroll) return;

    // ─── Base camera position ──────────────────────────────
    // 3/4 rear-side angle tracking the civet
    const progress = scroll.progress;

    // Camera path: starts high and back, moves forward with scroll
    const baseX = 3 + Math.sin(progress * Math.PI) * 0.5;
    const baseY = 2.5 - progress * 0.5; // Lower as we scroll deeper
    const baseZ = 5 - progress * 8; // Follow civet forward

    // ─── Section-based angle shifts ────────────────────────
    // Hero (0-20%): Low angle for power
    let angleOffsetY = 0;
    let angleOffsetX = 0;

    if (progress < 0.2) {
      angleOffsetY = -0.2; // Lower angle
      angleOffsetX = 0.3; // More dramatic side angle
    }
    // Services/Data (20-50%): Slightly elevated
    else if (progress < 0.5) {
      angleOffsetY = 0.3;
    }
    // Deep content (50%+): Return to cinematic
    else {
      angleOffsetY = -0.1;
    }

    // ─── Cursor parallax ───────────────────────────────────
    const cursorParallaxX = cursor ? (cursor.x - 0.5) * 0.3 : 0;
    const cursorParallaxY = cursor ? (0.5 - cursor.y) * 0.15 : 0;

    // ─── Target positions ──────────────────────────────────
    const targetX = baseX + angleOffsetX + cursorParallaxX;
    const targetY = baseY + angleOffsetY + cursorParallaxY;
    const targetZ = baseZ;

    // ─── Smooth damped follow ──────────────────────────────
    const damping = 2.0;
    cameraPos.current.x += (targetX - cameraPos.current.x) * dt * damping;
    cameraPos.current.y += (targetY - cameraPos.current.y) * dt * damping;
    cameraPos.current.z += (targetZ - cameraPos.current.z) * dt * damping;

    // Look-at target follows civet's approximate position
    const lookX = Math.sin(progress * Math.PI * 2) * 3 * 0.3;
    const lookZ = -progress * 40;
    cameraTarget.current.x += (lookX - cameraTarget.current.x) * dt * damping;
    cameraTarget.current.z += (lookZ - cameraTarget.current.z) * dt * damping;

    // Apply to camera
    state.camera.position.copy(cameraPos.current);
    state.camera.lookAt(cameraTarget.current);
  });

  return null; // This component only controls the camera
}
