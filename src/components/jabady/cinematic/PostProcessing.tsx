'use client';

import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

/**
 * CinematicPostProcessing — Post-processing pipeline
 *
 * Bloom: Stronger glow on Electric Blue accents (eyes, spine, tail rings)
 * so they're visible even behind semi-transparent content sections.
 * Vignette: Subtle cinematic dark edges.
 */

interface PostProcessingProps {
  enabled: boolean;
  quality: 'high' | 'medium' | 'low';
}

export default function CinematicPostProcessing({ enabled, quality }: PostProcessingProps) {
  if (!enabled) return null;

  const bloomIntensity = quality === 'high' ? 1.5 : quality === 'medium' ? 1.0 : 0.6;

  return (
    <EffectComposer multisampling={quality === 'high' ? 4 : 0}>
      <Bloom
        intensity={bloomIntensity}
        luminanceThreshold={0.4}
        luminanceSmoothing={0.8}
        mipmapBlur
        radius={0.8}
      />
      <Vignette
        offset={0.25}
        darkness={0.6}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
