'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from './useScrollTracker';
import type { CursorState } from './useCursorTracker';
import type { SceneData } from './SceneData';
import { ZONES, useZoneStore, type ZoneId } from './ZoneStore';

/**
 * CameraRig v2 — Zone-aware dolly-track camera with FOV dynamics
 *
 * Architecture:
 * - Camera smoothly interpolates to zone-specific coordinates
 * - FOV widens with scroll velocity (speed feel)
 * - Cursor provides subtle parallax for spatial depth
 * - Zone transitions are smooth damped — no jarring cuts
 * - Scroll velocity drives camera "acceleration" feel
 *
 * The camera is always tracking toward the current zone's target.
 * When a zone transition happens, the camera accelerates toward the
 * new zone's coordinates using smooth damping.
 */

interface CameraRigProps {
  scrollState: React.RefObject<ScrollState>;
  cursorState: React.RefObject<CursorState>;
  sceneData: React.MutableRefObject<SceneData>;
}

export default function CameraRig({ scrollState, cursorState, sceneData }: CameraRigProps) {
  const currentZone = useZoneStore((s) => s.currentZone);
  const scrollVelocity = useZoneStore((s) => s.scrollVelocity);
  const isTransitioning = useZoneStore((s) => s.isTransitioning);

  const cameraPos = useRef(new THREE.Vector3(4, 3, 6));
  const cameraTarget = useRef(new THREE.Vector3(0, 0.8, 0));
  const currentFOV = useRef(50);
  const targetFOV = useRef(50);

  // Get zone config
  const zoneConfig = useMemo(() => ZONES[currentZone], [currentZone]);

  useFrame((state, delta) => {
    const scroll = scrollState.current;
    const cursor = cursorState.current;
    const data = sceneData.current;
    const dt = Math.min(delta, 0.05);

    if (!scroll) return;

    const progress = scroll.progress;

    // ─── Zone-aware camera target ─────────────────────────────
    const zone = zoneConfig;
    const zoneTarget = zone.cameraPos;
    const zoneLookAt = zone.cameraTarget;

    // Base position from zone config + scroll-driven offset
    // Scroll moves camera forward along the Z axis within the zone
    const scrollZOffset = -progress * 40; // Total Z travel
    const baseX = zoneTarget.x;
    const baseY = zoneTarget.y;
    const baseZ = zoneTarget.z;

    // During transitions, interpolate between zones
    let targetX = baseX;
    let targetY = baseY;
    let targetZ = baseZ;

    // Scroll-driven camera travel along Z axis
    targetZ = baseZ;

    // ─── Cursor parallax ───────────────────────────────────────
    const cursorParallaxX = cursor ? (cursor.x - 0.5) * 0.4 : 0;
    const cursorParallaxY = cursor ? (0.5 - cursor.y) * 0.2 : 0;

    targetX += cursorParallaxX;
    targetY += cursorParallaxY;

    // ─── Scroll velocity camera effects ────────────────────────
    // Camera pulls back slightly when scrolling fast
    const velocityBoost = Math.abs(data.scrollVelocity) * 2;
    targetZ += velocityBoost * 1.5; // Pull back
    targetY += velocityBoost * 0.3; // Rise slightly

    // ─── FOV dynamics ──────────────────────────────────────────
    // FOV widens with scroll velocity for speed feel
    const baseFOV = zone.baseFOV;
    const fovBoost = Math.abs(data.scrollVelocity) * 15; // Up to 15° wider
    targetFOV.current = baseFOV + fovBoost;

    // Smooth FOV interpolation
    currentFOV.current += (targetFOV.current - currentFOV.current) * dt * 3;
    if ((state.camera as THREE.PerspectiveCamera).fov !== undefined) {
      (state.camera as THREE.PerspectiveCamera).fov = currentFOV.current;
      (state.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }

    // ─── Smooth damped follow ──────────────────────────────────
    const damping = isTransitioning ? 1.2 : 2.5; // Faster during transitions
    cameraPos.current.x += (targetX - cameraPos.current.x) * dt * damping;
    cameraPos.current.y += (targetY - cameraPos.current.y) * dt * damping;
    cameraPos.current.z += (targetZ - cameraPos.current.z) * dt * damping;

    // Look-at target (civet position)
    const civetX = data.civetWorldPos.x;
    const civetZ = data.civetWorldPos.z;
    const lookY = zoneLookAt.y;

    cameraTarget.current.x += (civetX - cameraTarget.current.x) * dt * damping;
    cameraTarget.current.y += (lookY - cameraTarget.current.y) * dt * damping;
    cameraTarget.current.z += (civetZ - cameraTarget.current.z) * dt * damping;

    // Apply
    state.camera.position.copy(cameraPos.current);
    state.camera.lookAt(cameraTarget.current);
  });

  return null;
}
