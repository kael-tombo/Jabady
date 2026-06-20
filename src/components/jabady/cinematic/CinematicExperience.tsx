'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import * as THREE from 'three';
import AbstractCivet from './AbstractCivet';
import ZoneEnvironments from './ZoneEnvironments';
import CameraRig from './CameraRig';
import CinematicPostProcessing from './PostProcessing';
import CivetTrail from './CivetTrail';
import CinematicLoader from './CinematicLoader';
import SceneDataBridge from './SceneDataBridge';
import HoverScanEffect from './HoverScanEffect';
import SmoothLighting from './SmoothLighting';
import SmoothFog from './SmoothFog';
import { useScrollTracker, type ScrollState } from './useScrollTracker';
import { useCursorTracker, type CursorState } from './useCursorTracker';
import { useAdaptiveQuality } from './useAdaptiveQuality';
import { getMoodForPath, useEnvironmentMood, type PageMood } from './EnvironmentMood';
import { useSectionReveals } from './useSectionReveals';
import { usePageTransition } from './usePageTransition';
import { useSceneData } from './SceneData';
import { useZoneStore, getZoneForRoute, ZONES, type ZoneId } from './ZoneStore';
import { useScanBridge } from './useScanBridge';

// Seeded random for deterministic positions in MobileFallback
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Scene — Persistent 3D game world
 *
 * Architecture (v6 — Zone-based persistent game world):
 * - 4 distinct zones seamlessly connected
 * - Camera smoothly travels between zone coordinates
 * - Civet acts as player character / guide
 * - FOV dynamics respond to scroll velocity
 * - Hover scanning effect on interactive elements
 * - Zone-aware routing (no page reloads, camera moves instead)
 * - All zones always mounted for seamless transitions
 *
 * "The website feels like an on-rails cinematic game."
 */
function Scene() {
  const scrollState = useScrollTracker();
  const cursorState = useCursorTracker();
  const quality = useAdaptiveQuality();
  const sceneData = useSceneData();
  const civetGroupRef = useRef<THREE.Group>(null);

  // Wire DOM hover events to 3D HoverScanEffect
  useScanBridge();

  // Zone state
  const currentZone = useZoneStore((s) => s.currentZone);
  const setZone = useZoneStore((s) => s.setZone);
  const isTransitioning = useZoneStore((s) => s.isTransitioning);
  const transitionProgress = useZoneStore((s) => s.transitionProgress);
  const setTransitionProgress = useZoneStore((s) => s.setTransitionProgress);
  const completeTransition = useZoneStore((s) => s.completeTransition);
  const setScrollVelocity = useZoneStore((s) => s.setScrollVelocity);

  const scrollRef = useRef<ScrollState>(scrollState.current);
  const cursorRef = useRef<CursorState>(cursorState.current);
  scrollRef.current = scrollState.current;
  cursorRef.current = cursorState.current;

  // Page-specific mood — updated via usePageTransition callback
  const [currentMood, setCurrentMood] = useState<PageMood>('home');

  // usePageTransition is the SINGLE source of truth for route change detection
  // It handles pushState monkey-patching and triggers civet leap + mood/zone updates
  const transitionState = usePageTransition({
    onRouteChange: (pathname) => {
      const mood = getMoodForPath(pathname);
      setCurrentMood(mood);
      const zone = getZoneForRoute(pathname);
      setZone(zone);
    },
  });

  // Zone transition animation
  useEffect(() => {
    if (!isTransitioning) {
      // Clear previous zone when transition completes
      sceneData.current.previousZone = null;
      return;
    }

    // Store previous zone for visibility logic in ZoneEnvironments
    const previousZone = useZoneStore.getState().previousZone;
    sceneData.current.previousZone = previousZone;

    const duration = 1200; // ms
    const startTime = performance.now();

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Smooth ease-in-out
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      setTransitionProgress(eased);

      if (progress >= 1) {
        completeTransition();
      } else {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isTransitioning, setTransitionProgress, completeTransition]);

  // Update scroll velocity in zone store
  useEffect(() => {
    const interval = setInterval(() => {
      const scroll = scrollRef.current;
      if (scroll) {
        setScrollVelocity(Math.abs(scroll.velocity));
      }
    }, 100);
    return () => clearInterval(interval);
  }, [setScrollVelocity]);

  // Initial mood/zone on mount (subsequent updates via usePageTransition callback)
  useEffect(() => {
    const mood = getMoodForPath(window.location.pathname);
    setCurrentMood(mood);
    const zone = getZoneForRoute(window.location.pathname);
    setZone(zone);
  }, [setZone]);

  const mood = useEnvironmentMood(currentMood);

  // Get current zone atmosphere
  const zoneConfig = ZONES[currentZone];
  const zoneAtmo = zoneConfig.atmosphere;

  return (
    <>
      {/* ─── Data Bridge — writes live data every frame ──────────── */}
      <SceneDataBridge
        sceneData={sceneData}
        scrollState={scrollRef}
        cursorState={cursorRef}
        transitionState={transitionState}
        civetGroupRef={civetGroupRef}
      />

      {/* ─── Zone-Aware Camera with FOV dynamics ─────────────── */}
      <CameraRig
        scrollState={scrollRef}
        cursorState={cursorRef}
        sceneData={sceneData}
      />

      {/* ─── Mood + Zone-Adaptive Light Rig (smooth transitions) ─── */}
      <SmoothLighting mood={currentMood} zoneId={currentZone} />

      <directionalLight
        position={[5, 12, 8]}
        intensity={0.4}
        color={0x88BBAA}
        castShadow={quality.tier !== 'low'}
        shadow-mapSize-width={quality.tier === 'high' ? 1024 : 512}
        shadow-mapSize-height={quality.tier === 'high' ? 1024 : 512}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.001}
      />

      {/* Fill */}
      <pointLight position={[4, 2, 3]} intensity={0.15} color={0x8B6914} distance={20} />

      {/* Hemisphere */}
      <hemisphereLight color={0x0D3B2E} groundColor={0x020806} intensity={0.1} />

      {/* Fog — smooth zone transitions */}
      <SmoothFog zoneId={currentZone} />

      {/* ─── Zone Environments (all mounted, visibility-controlled) ── */}
      <ZoneEnvironments
        quality={quality.tier}
        sceneData={sceneData}
        currentZone={currentZone}
        transitionProgress={transitionProgress}
      />

      {/* ─── Civet — Player Character / Guide ──────────────────── */}
      <AbstractCivet
        scrollState={scrollRef}
        cursorState={cursorRef}
        quality={quality.tier}
        civetGroupRef={civetGroupRef}
        sceneData={sceneData}
      />

      {/* ─── Civet Trail ──────────────────────────────────────────── */}
      {quality.tier !== 'low' && (
        <CivetTrail civetRef={civetGroupRef as React.MutableRefObject<THREE.Group | null>} quality={quality.tier} />
      )}

      {/* ─── Hover Scan Effect ────────────────────────────────────── */}
      {quality.tier !== 'low' && (
        <HoverScanEffect sceneData={sceneData} />
      )}

      {/* ─── Post-Processing ──────────────────────────────────────── */}
      <CinematicPostProcessing enabled={quality.postProcessingEnabled} quality={quality.tier} />

      <Preload all />
    </>
  );
}

/**
 * MobileFallback — Enhanced CSS-only animated background for mobile/touch
 *
 * Features:
 * - Animated gradient background with Electric Blue accents
 * - Floating particles with varied sizes and speeds
 * - Constellation line connections between nearby particles
 * - Responsive to scroll position (subtle shift)
 * - "Load 3D" button for powerful tablets
 */
function MobileFallback() {
  const [particles] = useState(() => {
    // Use seeded positions for consistency
    const rng = seededRandom(999);
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: rng() * 100,
      y: rng() * 100,
      size: 2 + rng() * 4,
      opacity: 0.08 + rng() * 0.18,
      duration: 5 + rng() * 8,
      delay: rng() * 5,
    }));
  });

  const [wants3D, setWants3D] = useState(false);

  // If user wants 3D on mobile (powerful tablet), re-render with Canvas
  if (wants3D) {
    return (
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
        <Canvas
          dpr={[0.75, 1]}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false }}
          camera={{ fov: 50, near: 0.1, far: 100, position: [4, 3, 6] }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 25% 40%, rgba(245, 166, 35, 0.08) 0%, transparent 55%),
            radial-gradient(ellipse at 75% 70%, rgba(13, 59, 46, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 20%, rgba(0, 100, 170, 0.05) 0%, transparent 60%),
            linear-gradient(180deg, #030A07 0%, #050F0A 30%, #0A1F17 60%, #0D3B2E 100%)
          `,
          animation: 'gradient-shift 20s ease infinite',
          backgroundSize: '200% 200%',
        }}
      />
      <div className="absolute inset-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: `rgba(245, 166, 35, ${p.opacity})`,
              left: `${p.x}%`,
              top: `${p.y}%`,
              animation: `float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
              boxShadow: `0 0 ${p.size * 2}px rgba(245, 166, 35, ${p.opacity * 0.5})`,
            }}
          />
        ))}
      </div>
      {/* Optional: load 3D experience on capable mobile devices */}
      <button
        onClick={() => setWants3D(true)}
        className="absolute bottom-4 right-4 pointer-events-auto px-3 py-1.5 text-[10px] font-medium text-[#F5A623]/60 border border-[#F5A623]/20 rounded-md bg-[#0D3B2E]/50 backdrop-blur-sm hover:text-[#F5A623] hover:border-[#F5A623]/40 transition-colors"
        aria-label="Load full 3D experience"
      >
        Load 3D
      </button>
    </div>
  );
}

/**
 * ReducedMotionFallback — Static CSS gradient
 */
function ReducedMotionFallback() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: -1,
        background: `
          radial-gradient(ellipse at 30% 50%, rgba(245, 166, 35, 0.03) 0%, transparent 60%),
          radial-gradient(ellipse at 70% 80%, rgba(13, 59, 46, 0.05) 0%, transparent 50%)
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
 * 2. Mobile/touch → Animated CSS gradient + particles
 * 3. Desktop → Full persistent 3D game world
 *
 * The persistent canvas never unmounts between page navigations.
 * Route changes trigger zone transitions (camera moves to new coordinates).
 */
export default function CinematicExperience() {
  const quality = useAdaptiveQuality();
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Initialize GSAP section reveals
  useSectionReveals();

  // Loading progress — uses Three.js loading manager for real progress,
  // with a simulated floor so users always see progress
  useEffect(() => {
    if (quality.reducedMotion || quality.useMobileFallback) {
      setIsLoading(false);
      return;
    }

    // Use a combination of real + simulated progress for a smooth experience
    // Real progress would come from THREE.DefaultLoadingManager but since
    // procedural geometry doesn't trigger it, we simulate with easing
    let progress = 0;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;
    const timer = setInterval(() => {
      // Ease progress: fast start, slow finish (feels more natural)
      progress += (1 - progress) * 0.08 + 0.01;
      if (progress >= 0.98) progress = 1;
      setLoadProgress(progress);
      if (progress >= 1) {
        clearInterval(timer);
        doneTimer = setTimeout(() => setIsLoading(false), 600);
      }
    }, 80);

    return () => {
      clearInterval(timer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [quality.reducedMotion, quality.useMobileFallback]);

  if (quality.reducedMotion) return <ReducedMotionFallback />;
  if (quality.useMobileFallback) return <MobileFallback />;

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      role="img"
      aria-label="Immersive 3D animated background featuring a Malagasy Civet character traveling through a bioluminescent forest, data canyons, holographic archives, and mountain summit. The environment responds to your scrolling and cursor movement."
    >
      {isLoading && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{
            zIndex: 2,
            background: 'linear-gradient(135deg, #030A07 0%, #050F0A 50%, #0D3B2E 100%)',
            transition: 'opacity 0.8s ease',
            opacity: loadProgress >= 1 ? 0 : 1,
          }}
        >
          {/* Jabady logo formation loader */}
          <div className="flex gap-3">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: '#F5A623',
                  animation: `node-pulse 1.5s var(--ease-jabady) infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
          {/* Progress bar */}
          <div className="w-32 h-0.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F5A623] rounded-full transition-all duration-200"
              style={{ width: `${Math.round(loadProgress * 100)}%` }}
            />
          </div>
        </div>
      )}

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
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{
          fov: 50,
          near: 0.1,
          far: 100,
          position: [4, 3, 6],
        }}
        style={{ opacity: 1.0 }}
      >
        <Suspense fallback={<CinematicLoader progress={loadProgress} />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
