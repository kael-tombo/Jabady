'use client';

import dynamic from 'next/dynamic';
import { useEnvironmentalPhysics, useCivetHover } from '@/hooks/use-environmental-physics';

// Dynamic imports to avoid SSR issues with Three.js and Canvas
const CivetEnvironment = dynamic(() => import('./CivetEnvironment'), { ssr: false });
const NocturnalParticleField = dynamic(() => import('./NocturnalParticleField'), { ssr: false });
const ScentTrailSystem = dynamic(() => import('./ScentTrailSystem'), { ssr: false });
const StrategicCivet = dynamic(() => import('./StrategicCivet'), { ssr: false });
const CivetPathEngine = dynamic(() => import('./CivetPathEngine'), { ssr: false });
const CivetInteractionLayer = dynamic(() => import('./CivetInteractionLayer'), { ssr: false });

/**
 * EnvironmentalSystem — Orchestrator for the complete 3D Civet Environment
 *
 * Layer stack (bottom to top):
 * 1. CivetEnvironment — Three.js terrain mesh with cursor ripples (z-0)
 * 2. NocturnalParticleField — 150 ambient light particles (z-1)
 * 3. ScentTrailSystem — Electric Blue scent trails on scroll (z-2)
 * 4. StrategicCivet — 12-node geometric entity with galloping motion (z-3)
 * 5. CivetPathEngine — Strategic pathing lines (z-4)
 * 6. CivetInteractionLayer — Page-specific interaction behaviors (z-5)
 * 7. EnvironmentalPhysics — custom easing, terrain breathing, micro-shifts
 *
 * All systems respect prefers-reduced-motion.
 * All systems are GPU-accelerated where possible.
 * The civet is felt but never seen — only its strategic intelligence.
 */
export default function EnvironmentalSystem() {
  // Initialize environmental physics
  useEnvironmentalPhysics();
  useCivetHover();

  return (
    <>
      <CivetEnvironment />
      <NocturnalParticleField />
      <ScentTrailSystem />
      <StrategicCivet />
      <CivetPathEngine />
      <CivetInteractionLayer />
    </>
  );
}
