'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEnvironmentMood, type PageMood } from './EnvironmentMood';
import { ZONES, useZoneStore, type ZoneId } from './ZoneStore';

/**
 * SmoothLighting — Smoothly interpolates lighting between mood/zone changes
 *
 * Instead of snapping light properties when mood changes (which causes
 * jarring visual pops), this component lerps all light values toward
 * their targets at a configurable rate.
 *
 * This creates the "seamless zone transition" feel where lighting
 * gradually shifts as the camera travels between zones.
 */

interface SmoothLightingProps {
  mood: PageMood;
  zoneId: ZoneId;
}

export default function SmoothLighting({ mood, zoneId }: SmoothLightingProps) {
  const targetMood = useEnvironmentMood(mood);
  const zoneConfig = ZONES[zoneId];
  const zoneAtmo = zoneConfig.atmosphere;

  // Refs for smooth interpolation
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const rimRef = useRef<THREE.SpotLight>(null);
  const secondaryRimRef = useRef<THREE.SpotLight>(null);
  const groundRef = useRef<THREE.PointLight>(null);

  // Pre-allocated colors for smooth lerping
  const currentAmbientColor = useMemo(() => new THREE.Color(zoneAtmo.ambientColor), []);
  const currentRimColor = useMemo(() => new THREE.Color(zoneAtmo.rimColor), []);
  const currentSecondaryRimColor = useMemo(() => new THREE.Color(targetMood.secondaryRimColor), []);
  const currentGroundColor = useMemo(() => new THREE.Color(targetMood.groundLightColor), []);

  const targetAmbientColor = useMemo(() => new THREE.Color(zoneAtmo.ambientColor), [zoneAtmo.ambientColor]);
  const targetRimColor = useMemo(() => new THREE.Color(zoneAtmo.rimColor), [zoneAtmo.rimColor]);
  const targetSecondaryRimColor = useMemo(() => new THREE.Color(targetMood.secondaryRimColor), [targetMood.secondaryRimColor]);
  const targetGroundColor = useMemo(() => new THREE.Color(targetMood.groundLightColor), [targetMood.groundLightColor]);

  const currentAmbientIntensity = useRef(zoneAtmo.ambientIntensity);
  const currentRimIntensity = useRef(zoneAtmo.rimIntensity);
  const currentSecondaryRimIntensity = useRef(targetMood.secondaryRimIntensity);
  const currentGroundIntensity = useRef(0.3);
  const targetGroundIntensity = useRef(0.3);

  useFrame((_, delta) => {
    // Delta-time independent lerping: speed * dt * 60 normalizes to ~1s at 60fps
    const dt = Math.min(delta, 0.05);
    const lerpSpeed = 0.03 * dt * 60;

    // Lerp colors
    currentAmbientColor.lerp(targetAmbientColor, lerpSpeed);
    currentRimColor.lerp(targetRimColor, lerpSpeed);
    currentSecondaryRimColor.lerp(targetSecondaryRimColor, lerpSpeed);
    currentGroundColor.lerp(targetGroundColor, lerpSpeed);

    // Lerp intensities
    currentAmbientIntensity.current += (zoneAtmo.ambientIntensity - currentAmbientIntensity.current) * lerpSpeed;
    currentRimIntensity.current += (zoneAtmo.rimIntensity - currentRimIntensity.current) * lerpSpeed;
    currentSecondaryRimIntensity.current += (targetMood.secondaryRimIntensity - currentSecondaryRimIntensity.current) * lerpSpeed;
    currentGroundIntensity.current += (targetGroundIntensity.current - currentGroundIntensity.current) * lerpSpeed;

    // Apply to lights
    if (ambientRef.current) {
      ambientRef.current.color.copy(currentAmbientColor);
      ambientRef.current.intensity = currentAmbientIntensity.current;
    }
    if (rimRef.current) {
      rimRef.current.color.copy(currentRimColor);
      rimRef.current.intensity = currentRimIntensity.current;
    }
    if (secondaryRimRef.current) {
      secondaryRimRef.current.color.copy(currentSecondaryRimColor);
      secondaryRimRef.current.intensity = currentSecondaryRimIntensity.current;
    }
    if (groundRef.current) {
      groundRef.current.color.copy(currentGroundColor);
      groundRef.current.intensity = currentGroundIntensity.current;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={zoneAtmo.ambientIntensity} color={zoneAtmo.ambientColor} />
      <spotLight ref={rimRef} position={[-5, 4, -6]} angle={0.7} penumbra={0.8} intensity={zoneAtmo.rimIntensity} color={zoneAtmo.rimColor} />
      <spotLight ref={secondaryRimRef} position={[6, 3, -4]} angle={0.5} penumbra={0.9} intensity={targetMood.secondaryRimIntensity} color={targetMood.secondaryRimColor} />
      <pointLight ref={groundRef} position={[0, -1, -2]} intensity={0.3} color={targetMood.groundLightColor} distance={12} />
    </>
  );
}
