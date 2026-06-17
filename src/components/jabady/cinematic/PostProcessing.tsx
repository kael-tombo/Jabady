'use client';

import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

/**
 * CinematicPostProcessing — Post-processing pipeline
 *
 * Effects:
 * - Bloom: Subtle glow on Electric Blue accents (eyes, spine, tail rings)
 * - Vignette: Dark edges for cinematic framing
 *
 * Note: ChromaticAberration is skipped due to R3F typing constraints.
 * The bloom effect alone provides sufficient cinematic polish.
 * AdaptiveQuality controls whether these are active.
 */

interface PostProcessingProps {
  enabled: boolean;
  quality: 'high' | 'medium' | 'low';
}

export default function CinematicPostProcessing({ enabled, quality }: PostProcessingProps) {
  if (!enabled) return null;

  const bloomIntensity = quality === 'high' ? 0.8 : quality === 'medium' ? 0.5 : 0.3;

  return (
    <EffectComposer multisampling={quality === 'high' ? 4 : 0}>
      <Bloom
        intensity={bloomIntensity}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        mipmapBlur
        radius={0.7}
      />
      <Vignette
        offset={0.3}
        darkness={0.7}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
