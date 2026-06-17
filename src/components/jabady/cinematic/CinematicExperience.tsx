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
 * Lighting strategy:
 * - Ambient: Low-intensity blue-tinted fill (0.15)
 * - Moonlight: Primary directional from above-right (0.4)
 * - Rim light: Electric Blue edge from behind-left (1.2)
 * - Fill: Warm side fill (0.15)
 * - Hemisphere: Sky/ground color blend (0.1)
 *
 * Fog: Gentle depth fog that doesn't obscure the civet
 * (near=8, far=50 — civet is at z=0 to z=-40)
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
      {/* Ambient — blue-tinted fill for night atmosphere */}
      <ambientLight intensity={0.15} color={0x1a2a4a} />

      {/* Moonlight — primary directional light */}
      <directionalLight
        position={[5, 12, 8]}
        intensity={0.4}
        color={0x6699cc}
        castShadow={quality.tier === 'high'}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />

      {/* Rim light — Electric Blue edge lighting (key cinematic effect) */}
      <spotLight
        position={[-5, 4, -6]}
        angle={0.7}
        penumbra={0.8}
        intensity={1.2}
        color={0x00B8FF}
      />

      {/* Second rim — opposite side for depth */}
      <spotLight
        position={[6, 3, -4]}
        angle={0.5}
        penumbra={0.9}
        intensity={0.6}
        color={0x0066aa}
      />

      {/* Fill — subtle warm side fill */}
      <pointLight
        position={[4, 2, 3]}
        intensity={0.15}
        color={0x2244aa}
        distance={20}
      />

      {/* Ground light — Electric Blue ground bounce */}
      <pointLight
        position={[0, -1, -2]}
        intensity={0.3}
        color={0x00B8FF}
        distance={12}
      />

      {/* Hemisphere — sky/ground ambient blend */}
      <hemisphereLight
        color={0x0B1F3B}
        groundColor={0x000508}
        intensity={0.1}
      />

      {/* Scene fog — gentle atmospheric depth, doesn't obscure nearby civet */}
      <fog attach="fog" args={[0x050c17, 8, 50]} />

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
 * KEY DESIGN DECISIONS:
 * - Canvas opacity: 1.0 (the scene handles its own transparency)
 * - No dark overlay on top of canvas (was making scene invisible)
 * - Instead, scene fog + dark materials provide the navy atmosphere
 * - Text readability ensured by the fact that content sections
 *   have their own white/colored backgrounds
 * - The 3D scene is visible BETWEEN content sections and at the edges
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
      {/* R3F Canvas — full opacity, scene handles own atmosphere */}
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
          failIfMajorPerformanceCaveat: false,
        }}
        camera={{
          fov: 50,
          near: 0.1,
          far: 100,
          position: [3, 2.5, 5],
        }}
        style={{
          opacity: 1.0,
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
