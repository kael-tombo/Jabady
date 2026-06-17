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
 * LoadingFallback — NodeLoader-style 3 Electric Blue dots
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
 * Scene — Inner R3F scene
 *
 * Full cinematic setup:
 * - 7-light rig (ambient, directional, 2 rim, fill, ground, hemisphere)
 * - Section-aware camera with cursor parallax
 * - Sky dome, forest, civet, particles, ground pools
 * - Bloom + vignette post-processing
 * - GSAP-enhanced scroll tracking with section detection
 */
function Scene() {
  const scrollState = useScrollTracker();
  const cursorState = useCursorTracker();
  const quality = useAdaptiveQuality();

  const scrollRef = useRef<ScrollState>(scrollState.current);
  const cursorRef = useRef<CursorState>(cursorState.current);
  scrollRef.current = scrollState.current;
  cursorRef.current = cursorState.current;

  return (
    <>
      <CameraRig scrollState={scrollRef} cursorState={cursorRef} />

      {/* ─── 7-Light Cinematic Rig ──────────────────────────── */}
      <ambientLight intensity={0.15} color={0x1a2a4a} />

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

      {/* Key rim — Electric Blue from behind-left */}
      <spotLight position={[-5, 4, -6]} angle={0.7} penumbra={0.8} intensity={1.2} color={0x00B8FF} />

      {/* Secondary rim — from opposite side */}
      <spotLight position={[6, 3, -4]} angle={0.5} penumbra={0.9} intensity={0.6} color={0x0066aa} />

      {/* Fill */}
      <pointLight position={[4, 2, 3]} intensity={0.15} color={0x2244aa} distance={20} />

      {/* Ground bounce */}
      <pointLight position={[0, -1, -2]} intensity={0.3} color={0x00B8FF} distance={12} />

      {/* Hemisphere */}
      <hemisphereLight color={0x0B1F3B} groundColor={0x000508} intensity={0.1} />

      {/* Fog */}
      <fog attach="fog" args={[0x050c17, 8, 50]} />

      {/* Environment */}
      <ForestEnvironment quality={quality.tier} scrollProgress={scrollRef.current?.progress ?? 0} />

      {/* Civet */}
      <AbstractCivet scrollState={scrollRef} cursorState={cursorRef} quality={quality.tier} />

      {/* Post-Processing */}
      <CinematicPostProcessing enabled={quality.postProcessingEnabled} quality={quality.tier} />

      <Preload all />
    </>
  );
}

/**
 * MobileFallback — CSS-only animated background for mobile/touch
 *
 * Replaces the WebGL canvas with:
 * - Animated gradient background (Deep Navy → Electric Blue accents)
 * - CSS particle animation (floating dots)
 * - No GPU-heavy WebGL — preserves battery life
 */
function MobileFallback() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 25% 40%, rgba(0, 184, 255, 0.06) 0%, transparent 55%),
            radial-gradient(ellipse at 75% 70%, rgba(11, 31, 59, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 20%, rgba(0, 100, 170, 0.04) 0%, transparent 60%),
            linear-gradient(180deg, #020810 0%, #050c17 30%, #081525 60%, #0B1F3B 100%)
          `,
          animation: 'gradient-shift 20s ease infinite',
          backgroundSize: '200% 200%',
        }}
      />

      {/* CSS particle dots */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              backgroundColor: `rgba(0, 184, 255, ${0.1 + Math.random() * 0.15})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * ReducedMotionFallback — Static CSS gradient for accessibility
 */
function ReducedMotionFallback() {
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

/**
 * CinematicExperience — Main entry point
 *
 * Three rendering paths:
 * 1. Reduced motion → Static CSS gradient
 * 2. Mobile/touch → Animated CSS gradient + particles (no WebGL)
 * 3. Desktop → Full R3F WebGL cinematic scene
 */
export default function CinematicExperience() {
  const quality = useAdaptiveQuality();

  // Path 1: Accessibility
  if (quality.reducedMotion) {
    return <ReducedMotionFallback />;
  }

  // Path 2: Mobile
  if (quality.useMobileFallback) {
    return <MobileFallback />;
  }

  // Path 3: Full WebGL
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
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
        style={{ opacity: 1.0 }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
