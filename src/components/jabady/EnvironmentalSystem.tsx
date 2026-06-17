'use client';

import dynamic from 'next/dynamic';
import { useEnvironmentalPhysics, useCivetHover } from '@/hooks/use-environmental-physics';

// Dynamic imports to avoid SSR issues with Three.js and Canvas
const CivetEnvironment = dynamic(() => import('./CivetEnvironment'), { ssr: false });
const NocturnalParticleField = dynamic(() => import('./NocturnalParticleField'), { ssr: false });
const ScentTrailSystem = dynamic(() => import('./ScentTrailSystem'), { ssr: false });

/**
 * EnvironmentalSystem — Orchestrator for the complete 3D Civet Environment
 * 
 * Combines all environmental systems:
 * 1. CivetEnvironment — Three.js terrain mesh with cursor ripples
 * 2. NocturnalParticleField — 150 ambient light particles
 * 3. ScentTrailSystem — Electric Blue scent trails on scroll
 * 4. EnvironmentalPhysics — custom easing, terrain breathing, micro-shifts
 * 
 * All systems respect prefers-reduced-motion.
 * All systems are GPU-accelerated where possible.
 * The civet is felt but never seen.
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
    </>
  );
}
