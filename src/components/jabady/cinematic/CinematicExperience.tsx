'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import AbstractCivet from './AbstractCivet';
import ForestEnvironment from './ForestEnvironment';
import CameraRig from './CameraRig';
import CinematicPostProcessing from './PostProcessing';
import { useScrollTracker, type ScrollState } from './useScrollTracker';
import { useCursorTracker, type CursorState } from './useCursorTracker';
import { useAdaptiveQuality } from './useAdaptiveQuality';

/**
 * LoadingFallback — Minimal geometric loader while 3D scene initializes
 * Matches the NodeLoader design system (3 pulsing Electric Blue dots)
 */
function LoadingFallback() {
  return (
    <group>
      {[-0.15, 0, 0.15].map((offset, i) => (
        <mesh key={i} position={[offset, 0, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color={0x00B8FF} transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Scene — Inner scene content (must be inside Canvas for R3F hooks)
 *
 * Scene hierarchy:
 * 1. CameraRig — Scroll + cursor driven cinematic camera
 * 2. Lighting — Ambient, directional, rim, and accent lights
 * 3. Fog — Depth-based atmospheric fog
 * 4. ForestEnvironment — Trees, terrain, particles
 * 5. AbstractCivet — The geometric 3D civet
 * 6. PostProcessing — Bloom, vignette
 */
function Scene() {
  const scrollState = useScrollTracker();
  const cursorState = useCursorTracker();
  const quality = useAdaptiveQuality();

  // Keep refs in sync for child components
  const scrollRef = useRef<ScrollState>(scrollState.current);
  const cursorRef = useRef<CursorState>(cursorState.current);
  scrollRef.current = scrollState.current;
  cursorRef.current = cursorState.current;

  return (
    <>
      {/* Camera system */}
      <CameraRig scrollState={scrollRef} cursorState={cursorRef} />

      {/* ─── Lighting Setup ─────────────────────────────────── */}
      {/* Ambient — very dim, blue-tinted */}
      <ambientLight intensity={0.06} color={0x1a2a4a} />

      {/* Moonlight — soft directional from above */}
      <directionalLight
        position={[3, 10, 5]}
        intensity={0.12}
        color={0x4488cc}
        castShadow={quality.tier === 'high'}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
      />

      {/* Rim light — Electric Blue edge lighting from behind */}
      <spotLight
        position={[-4, 3, -8]}
        angle={0.6}
        penumbra={0.9}
        intensity={0.4}
        color={0x00B8FF}
      />

      {/* Accent — warm fill from the side */}
      <pointLight
        position={[5, 2, 2]}
        intensity={0.08}
        color={0x2244aa}
        distance={15}
      />

      {/* Ground bounce light */}
      <hemisphereLight
        color={0x0B1F3B}
        groundColor={0x000000}
        intensity={0.04}
      />

      {/* Scene fog — atmospheric depth */}
      <fog attach="fog" args={[0x050c17, 4, 30]} />

      {/* Forest Environment */}
      <ForestEnvironment
        quality={quality.tier}
        scrollProgress={scrollRef.current?.progress ?? 0}
      />

      {/* The Civet */}
      <AbstractCivet
        scrollState={scrollRef}
        cursorState={cursorRef}
        quality={quality.tier}
      />

      {/* Post-Processing */}
      <CinematicPostProcessing
        enabled={quality.postProcessingEnabled}
        quality={quality.tier}
      />

      {/* Preload assets */}
      <Preload all />
    </>
  );
}

/**
 * CinematicExperience — Main R3F Canvas wrapper
 *
 * Replaces the previous 6-layer Canvas 2D system with a single
 * performant R3F scene. Positioned behind the UI (z-index: -1)
 * with pointer-events: none.
 *
 * Features:
 * - Adaptive quality (high/medium/low) based on FPS monitoring
 * - Mobile detection → reduced quality
 * - prefers-reduced-motion → CSS-only fallback
 * - Dark gradient overlay for text readability
 * - Progressive loading with NodeLoader-style spinner
 */
export default function CinematicExperience() {
  const quality = useAdaptiveQuality();

  // Reduced motion: don't render 3D at all, use CSS gradient fallback
  if (quality.reducedMotion) {
    return (
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: -1,
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(0, 184, 255, 0.03) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 80%, rgba(11, 31, 59, 0.05) 0%, transparent 50%)
          `,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      {/* Dark gradient overlay — ensures text readability over 3D scene */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              135deg,
              rgba(11, 31, 59, 0.35) 0%,
              rgba(6, 13, 24, 0.55) 40%,
              rgba(11, 31, 59, 0.3) 70%,
              rgba(6, 13, 24, 0.45) 100%
            )
          `,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* R3F Canvas */}
      <Canvas
        shadows={quality.tier === 'high'}
        dpr={
          quality.tier === 'high' ? [1, 1.5] :
          quality.tier === 'medium' ? [1, 1.25] :
          [0.75, 1]
        }
        gl={{
          antialias: quality.tier !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
          failIfMajorPerformanceCaveat: true,
        }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 100,
          position: [3, 2.5, 5],
        }}
        style={{
          opacity: quality.tier === 'high' ? 0.75 : quality.tier === 'medium' ? 0.6 : 0.5,
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
