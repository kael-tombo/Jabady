'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette, DepthOfField, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { useZoneStore } from './ZoneStore';

/**
 * CinematicPostProcessing — Full cinematic pipeline v2
 *
 * Effects (in order):
 * 1. Depth of Field — Cinematic bokeh blur (high quality only)
 * 2. Chromatic Aberration — Subtle color fringing, intensifies with speed
 * 3. Bloom — Electric Blue accent glow
 * 4. Vignette — Dark edges for cinematic framing
 *
 * NEW: Chromatic Aberration intensifies with scroll velocity,
 * creating a cinematic "speed feel" during fast scrolling.
 * The faster you scroll, the more color fringing appears.
 */

interface PostProcessingProps {
  enabled: boolean;
  quality: 'high' | 'medium' | 'low';
  /** Current civet z-position for DoF focus */
  focusDistance?: number;
}

export default function CinematicPostProcessing({ enabled, quality, focusDistance = 5 }: PostProcessingProps) {
  if (!enabled) return null;

  const bloomIntensity = quality === 'high' ? 1.5 : quality === 'medium' ? 1.0 : 0.6;

  // Chromatic aberration offset — will be updated by ScrollVelocityDriver
  const chromaOffset = useRef(new THREE.Vector2(0.0006, 0.0006));

  // Memoize effects array to avoid recreating JSX elements every render
  const effects = useMemo(() => {
    const arr = [
      <ChromaticAberration
        key="chromatic"
        offset={chromaOffset.current}
        radialModulation={true}
        modulationOffset={0.5}
        blendFunction={BlendFunction.NORMAL}
      />,
      <Bloom
        key="bloom"
        intensity={bloomIntensity}
        luminanceThreshold={0.4}
        luminanceSmoothing={0.8}
        mipmapBlur
        radius={0.8}
      />,
      <Vignette
        key="vignette"
        offset={0.25}
        darkness={0.6}
        blendFunction={BlendFunction.NORMAL}
      />,
    ];

    if (quality === 'high') {
      arr.unshift(
        <DepthOfField
          key="dof"
          focusDistance={0.01}
          focalLength={0.05}
          bokehScale={3}
        />
      );
    }

    return arr;
  }, [bloomIntensity, quality]);

  return (
    <>
      {/* Scroll-velocity driver updates chromatic aberration offset per frame */}
      <ScrollVelocityDriver chromaOffset={chromaOffset} />
      <EffectComposer multisampling={quality === 'high' ? 4 : 0}>
        {effects}
      </EffectComposer>
    </>
  );
}

/**
 * ScrollVelocityDriver — Reads scroll velocity from ZoneStore
 * and drives chromatic aberration intensity.
 *
 * At rest: very subtle CA (0.0004) — barely perceptible
 * Fast scroll: stronger CA (0.003) — visible speed fringing
 *
 * v2: Reads from Zustand inside useFrame to avoid React re-renders.
 */
function ScrollVelocityDriver({ chromaOffset }: { chromaOffset: React.MutableRefObject<THREE.Vector2> }) {
  useFrame(() => {
    // Read velocity from Zustand store inside useFrame (no re-render subscription)
    const scrollVelocity = useZoneStore.getState().scrollVelocity;

    // Base aberration + velocity-scaled boost
    const baseOffset = 0.0004;
    const maxOffset = 0.003;
    const targetOffset = baseOffset + scrollVelocity * (maxOffset - baseOffset);

    // Smooth interpolation
    const currentX = chromaOffset.current.x;
    const currentY = chromaOffset.current.y;
    chromaOffset.current.set(
      currentX + (targetOffset - currentX) * 0.08,
      currentY + (targetOffset - currentY) * 0.08,
    );
  });

  return null;
}
