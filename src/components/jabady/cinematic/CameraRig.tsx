'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';

/**
 * CameraRig — Cinematic camera with section-aware behavior
 *
 * Section camera profiles:
 * - hero: Low angle, wide FOV feel — power and grandeur
 * - services/automation/ai: Elevated strategic view
 * - testimonials/case-studies: Intimate, closer framing
 * - conversion/roi: Pull back slightly, wider context
 * - default: 3/4 rear-side tracking
 *
 * All transitions are smooth damped — no jarring camera cuts.
 * Cursor provides subtle parallax for spatial depth.
 */

interface CameraRigProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
}

// Camera profiles per section type
const SECTION_PROFILES: Record<string, {
  offsetX: number; offsetY: number; offsetZ: number;
  lookAtY: number; damping: number;
}> = {
  hero:           { offsetX: 3.5, offsetY: -0.3, offsetZ: 6,   lookAtY: 0.8,  damping: 2.0 },
  trust:          { offsetX: 3.5, offsetY: 0,    offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  problem:        { offsetX: 3.0, offsetY: 0.1,  offsetZ: 5.5, lookAtY: 0.6,  damping: 2.5 },
  value:          { offsetX: 3.5, offsetY: -0.1, offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  services:       { offsetX: 4.0, offsetY: 0.3,  offsetZ: 7,   lookAtY: 0.6,  damping: 2.0 },
  automation:     { offsetX: 4.0, offsetY: 0.3,  offsetZ: 7,   lookAtY: 0.6,  damping: 2.0 },
  'ai-capabilities': { offsetX: 4.0, offsetY: 0.3, offsetZ: 7, lookAtY: 0.6,  damping: 2.0 },
  solutions:      { offsetX: 3.5, offsetY: 0.1,  offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  testimonials:   { offsetX: 3.0, offsetY: -0.2, offsetZ: 5,   lookAtY: 0.8,  damping: 3.0 },
  industries:     { offsetX: 3.5, offsetY: 0,    offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  process:        { offsetX: 3.5, offsetY: 0.1,  offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  impact:         { offsetX: 3.5, offsetY: 0,    offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  'case-studies': { offsetX: 3.0, offsetY: -0.2, offsetZ: 5,   lookAtY: 0.8,  damping: 3.0 },
  'roi-calculator': { offsetX: 3.5, offsetY: 0.1, offsetZ: 6, lookAtY: 0.7,  damping: 2.5 },
  faq:            { offsetX: 3.5, offsetY: 0,    offsetZ: 6,   lookAtY: 0.7,  damping: 2.5 },
  conversion:     { offsetX: 4.0, offsetY: -0.1, offsetZ: 7,   lookAtY: 0.6,  damping: 2.0 },
};

const DEFAULT_PROFILE = SECTION_PROFILES.hero;

export default function CameraRig({ scrollState, cursorState }: CameraRigProps) {
  const cameraPos = useRef(new THREE.Vector3(4, 3, 6));
  const cameraTarget = useRef(new THREE.Vector3(0, 0.7, 0));

  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const dt = Math.min(delta, 0.05);

    if (!scroll) return;

    const progress = scroll.progress;
    const section = scroll.section || 'hero';

    // Get camera profile for current section
    const profile = SECTION_PROFILES[section] || DEFAULT_PROFILE;

    // ─── Base camera position — follows the civet ──────────
    const civetZ = -progress * 40;
    const civetX = Math.sin(progress * Math.PI * 2) * 4 * 0.5;

    const baseX = civetX + profile.offsetX + Math.sin(progress * Math.PI) * 0.5;
    const baseY = 3.0 - progress * 0.3 + profile.offsetY;
    const baseZ = civetZ + profile.offsetZ;

    // ─── Cursor parallax ───────────────────────────────────
    const cursorParallaxX = cursor ? (cursor.x - 0.5) * 0.4 : 0;
    const cursorParallaxY = cursor ? (0.5 - cursor.y) * 0.2 : 0;

    const targetX = baseX + cursorParallaxX;
    const targetY = baseY + cursorParallaxY;
    const targetZ = baseZ;

    // ─── Smooth damped follow ──────────────────────────────
    const damping = profile.damping;
    cameraPos.current.x += (targetX - cameraPos.current.x) * dt * damping;
    cameraPos.current.y += (targetY - cameraPos.current.y) * dt * damping;
    cameraPos.current.z += (targetZ - cameraPos.current.z) * dt * damping;

    // Look-at target
    const lookY = profile.lookAtY;
    cameraTarget.current.x += (civetX - cameraTarget.current.x) * dt * damping;
    cameraTarget.current.y += (lookY - cameraTarget.current.y) * dt * damping;
    cameraTarget.current.z += (civetZ - cameraTarget.current.z) * dt * damping;

    // Apply
    state.camera.position.copy(cameraPos.current);
    state.camera.lookAt(cameraTarget.current);
  });

  return null;
}
