'use client';

import { EffectComposer, Bloom, Vignette, DepthOfField } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

/**
 * CinematicPostProcessing — Full cinematic pipeline
 *
 * Effects (in order):
 * 1. Depth of Field — Cinematic bokeh blur (high quality only)
 * 2. Bloom — Electric Blue accent glow
 * 3. Vignette — Dark edges for cinematic framing
 *
 * DoF focuses on the civet (at z ≈ scroll-driven position)
 * while blurring foreground and far background for depth.
 */

interface PostProcessingProps {
  enabled: boolean;
  quality: 'high' | 'medium' | 'low';
  /** Current civet z-position for DoF focus */
  focusDistance?: number;
}

export default function CinematicPostProcessing({ enabled, quality, focusDistance = 5 }: PostProcessingProps) {
  if (!enabled) return null;

  const bloomIntensity = quality === 'high' ? 1.5 : quality === 'medium' ? 1.0 : 0.6;

  // Build effects array conditionally to avoid TS issues with && in JSX children
  const effects = [
    <Bloom
      key="bloom"
      intensity={bloomIntensity}
      luminanceThreshold={0.4}
      luminanceSmoothing={0.8}
      mipmapBlur
      radius={0.8}
    />,
    <Vignette
      key="vignette"
      offset={0.25}
      darkness={0.6}
      blendFunction={BlendFunction.NORMAL}
    />,
  ];

  if (quality === 'high') {
    effects.unshift(
      <DepthOfField
        key="dof"
        focusDistance={0.01}
        focalLength={0.05}
        bokehScale={3}
      />
    );
  }

  return (
    <EffectComposer multisampling={quality === 'high' ? 4 : 0}>
      {effects}
    </EffectComposer>
  );
}
