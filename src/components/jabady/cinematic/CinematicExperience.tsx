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
import { useScrollTracker, type ScrollState } from './useScrollTracker';
import { useCursorTracker, type CursorState } from './useCursorTracker';
import { useAdaptiveQuality } from './useAdaptiveQuality';
import { getMoodForPath, useEnvironmentMood } from './EnvironmentMood';
import { useSectionReveals } from './useSectionReveals';
import { usePageTransition } from './usePageTransition';
import { useSceneData } from './SceneData';
import { useZoneStore, getZoneForRoute, ZONES, type ZoneId } from './ZoneStore';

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
  const transitionState = usePageTransition();
  const sceneData = useSceneData();
  const civetGroupRef = useRef<THREE.Group>(null);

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

  // Zone transition animation
  useEffect(() => {
    if (!isTransitioning) return;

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

  // Page-specific mood
  const [currentMood, setCurrentMood] = useState<string>('home');
  useEffect(() => {
    const updateMood = () => {
      const mood = getMoodForPath(window.location.pathname);
      setCurrentMood(mood);

      // Update zone based on route
      const zone = getZoneForRoute(window.location.pathname);
      setZone(zone);
    };
    updateMood();
    window.addEventListener('popstate', updateMood);
    // Single pushState monkey-patch (combines mood + zone detection)
    const originalPushState = history.pushState;
    history.pushState = function (...args) {
      originalPushState.apply(this, args);
      setTimeout(updateMood, 50);
    };
    return () => {
      window.removeEventListener('popstate', updateMood);
      history.pushState = originalPushState;
    };
  }, [setZone]);

  const mood = useEnvironmentMood(currentMood as any);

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

      {/* ─── Mood + Zone-Adaptive Light Rig ─────────────────────── */}
      <ambientLight intensity={zoneAtmo.ambientIntensity} color={zoneAtmo.ambientColor} />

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

      {/* Key rim — zone-adaptive */}
      <spotLight position={[-5, 4, -6]} angle={0.7} penumbra={0.8} intensity={zoneAtmo.rimIntensity} color={zoneAtmo.rimColor} />

      {/* Secondary rim */}
      <spotLight position={[6, 3, -4]} angle={0.5} penumbra={0.9} intensity={mood.secondaryRimIntensity} color={mood.secondaryRimColor} />

      {/* Fill */}
      <pointLight position={[4, 2, 3]} intensity={0.15} color={0x2244aa} distance={20} />

      {/* Ground bounce */}
      <pointLight position={[0, -1, -2]} intensity={0.3} color={mood.groundLightColor} distance={12} />

      {/* Hemisphere */}
      <hemisphereLight color={0x0B1F3B} groundColor={0x000508} intensity={0.1} />

      {/* Fog — zone-adaptive */}
      <fog attach="fog" args={[zoneAtmo.fogColor, zoneAtmo.fogNear, zoneAtmo.fogFar]} />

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
 * MobileFallback — CSS-only animated background for mobile/touch
 */
function MobileFallback() {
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
            radial-gradient(ellipse at 25% 40%, rgba(0, 184, 255, 0.06) 0%, transparent 55%),
            radial-gradient(ellipse at 75% 70%, rgba(11, 31, 59, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 20%, rgba(0, 100, 170, 0.04) 0%, transparent 60%),
            linear-gradient(180deg, #020810 0%, #050c17 30%, #081525 60%, #0B1F3B 100%)
          `,
          animation: 'gradient-shift 20s ease infinite',
          backgroundSize: '200% 200%',
        }}
      />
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
 * ReducedMotionFallback — Static CSS gradient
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

  // Loading progress
  useEffect(() => {
    if (quality.reducedMotion || quality.useMobileFallback) {
      setIsLoading(false);
      return;
    }

    const timer = setInterval(() => {
      setLoadProgress(prev => {
        if (prev >= 1) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 1;
        }
        return prev + 0.05;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [quality.reducedMotion, quality.useMobileFallback]);

  if (quality.reducedMotion) return <ReducedMotionFallback />;
  if (quality.useMobileFallback) return <MobileFallback />;

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    >
      {isLoading && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            zIndex: 2,
            background: 'linear-gradient(135deg, #020810 0%, #050c17 50%, #0B1F3B 100%)',
            transition: 'opacity 0.8s ease',
            opacity: loadProgress >= 1 ? 0 : 1,
          }}
        >
          <div className="flex gap-3">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: '#00B8FF',
                  animation: `node-pulse 1.5s var(--ease-jabady) infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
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
