'use client';

import dynamic from 'next/dynamic';
import { useEnvironmentalPhysics, useCivetHover, usePageEnvironment } from '@/hooks/use-environmental-physics';

// New cinematic 3D experience — replaces all 6 canvas layers
const CinematicExperience = dynamic(() => import('./cinematic/CinematicExperience'), {
  ssr: false,
  loading: () => (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1, background: 'radial-gradient(ellipse at 30% 50%, rgba(245, 166, 35, 0.02) 0%, transparent 60%)' }}
      aria-hidden="true"
    />
  ),
});

/**
 * EnvironmentalSystem — Orchestrator for the Cinematic 3D Civet Experience
 *
 * Architecture (v2 — Cinematic):
 * - Single R3F Canvas replaces the previous 6-layer Canvas 2D system
 * - AbstractCivet: Stylized geometric 3D civet with procedural galloping
 * - ForestEnvironment: Abstract night forest with glass trees + fog
 * - CameraRig: Scroll-driven cinematic camera with cursor parallax
 * - PostProcessing: Bloom, vignette, chromatic aberration
 * - AdaptiveQuality: Auto-scales based on frame rate
 *
 * All systems respect prefers-reduced-motion.
 * All systems are GPU-accelerated via WebGL.
 * The civet is felt as cinematic presence — strategic intelligence in motion.
 */
export default function EnvironmentalSystem() {
  // Keep environmental physics hooks for CSS-level effects
  useEnvironmentalPhysics();
  useCivetHover();

  return <CinematicExperience />;
}

// Re-export usePageEnvironment for page-level use
export { usePageEnvironment };
