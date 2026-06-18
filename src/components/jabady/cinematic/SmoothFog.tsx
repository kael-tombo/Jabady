'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ZONES, useZoneStore, type ZoneId } from './ZoneStore';

/**
 * SmoothFog — Smoothly interpolates fog between zone changes
 *
 * Unlike the declarative <fog> component which snaps to new values instantly,
 * this component lerps fog color/near/far toward target values each frame,
 * creating seamless visual transitions as the camera travels between zones.
 */

interface SmoothFogProps {
  zoneId: ZoneId;
}

export default function SmoothFog({ zoneId }: SmoothFogProps) {
  const fogRef = useRef<THREE.Fog>(null);

  const zoneConfig = ZONES[zoneId];
  const zoneAtmo = zoneConfig.atmosphere;

  // Pre-allocated color for smooth lerping
  const currentColor = useMemo(() => new THREE.Color(zoneAtmo.fogColor), []);
  const targetColor = useMemo(() => new THREE.Color(zoneAtmo.fogColor), [zoneAtmo.fogColor]);

  const currentNear = useRef(zoneAtmo.fogNear);
  const currentFar = useRef(zoneAtmo.fogFar);

  useFrame((_, delta) => {
    if (!fogRef.current) return;

    const dt = Math.min(delta, 0.05);
    const lerpSpeed = 0.03 * dt * 60;

    // Lerp color toward target
    currentColor.lerp(targetColor, lerpSpeed);

    // Lerp near/far toward target
    currentNear.current += (zoneAtmo.fogNear - currentNear.current) * lerpSpeed;
    currentFar.current += (zoneAtmo.fogFar - currentFar.current) * lerpSpeed;

    // Apply
    fogRef.current.color.copy(currentColor);
    fogRef.current.near = currentNear.current;
    fogRef.current.far = currentFar.current;
  });

  return <fog ref={fogRef} attach="fog" args={[zoneAtmo.fogColor, zoneAtmo.fogNear, zoneAtmo.fogFar]} />;
}
