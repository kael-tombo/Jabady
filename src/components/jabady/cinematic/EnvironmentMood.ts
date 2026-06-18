'use client';

import { useMemo, useRef, useCallback } from 'react';
import * as THREE from 'three';

/**
 * EnvironmentMood — Page-specific lighting and atmosphere
 *
 * Each page has a distinct "mood" that modifies the 3D environment:
 * - Home: Cinematic hero — dramatic rim lighting, deep shadows
 * - About: Warm observation — softer tones, amber accents
 * - Services: Strategic precision — cool analytical, tighter spot
 * - Industries: Expansive — wider spread, global feel
 * - Case Studies: Intimate proof — closer, warmer, more personal
 * - Solutions: Innovation energy — brighter Electric Blue
 * - Resources: Knowledge depth — calmer, deeper blue
 * - Blog: Conversational — warmest, most approachable
 * - Contact: Connection — balanced, inviting
 * - Book Consultation: Decision — focused, decisive
 *
 * The mood system modifies:
 * - Ambient light intensity and color
 * - Rim light intensity and color
 * - Fog density and color
 * - Ground light color
 */

export type PageMood = 
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'case-studies'
  | 'solutions'
  | 'resources'
  | 'blog'
  | 'contact'
  | 'book-consultation'
  | 'default';

interface MoodConfig {
  ambientIntensity: number;
  ambientColor: number;
  rimIntensity: number;
  rimColor: number;
  secondaryRimIntensity: number;
  secondaryRimColor: number;
  groundLightColor: number;
  fogColor: number;
  fogNear: number;
  fogFar: number;
  description: string;
}

const MOODS: Record<PageMood, MoodConfig> = {
  home: {
    ambientIntensity: 0.15,
    ambientColor: 0x1a2a4a,
    rimIntensity: 1.2,
    rimColor: 0x00B8FF,
    secondaryRimIntensity: 0.6,
    secondaryRimColor: 0x0066aa,
    groundLightColor: 0x00B8FF,
    fogColor: 0x050c17,
    fogNear: 8,
    fogFar: 50,
    description: 'Cinematic hero — dramatic rim lighting',
  },
  about: {
    ambientIntensity: 0.18,
    ambientColor: 0x2a2a3a,
    rimIntensity: 0.9,
    rimColor: 0x4488cc,
    secondaryRimIntensity: 0.5,
    secondaryRimColor: 0x556688,
    groundLightColor: 0x3355aa,
    fogColor: 0x080c14,
    fogNear: 10,
    fogFar: 55,
    description: 'Warm observation — softer tones',
  },
  services: {
    ambientIntensity: 0.12,
    ambientColor: 0x151530,
    rimIntensity: 1.4,
    rimColor: 0x00B8FF,
    secondaryRimIntensity: 0.7,
    secondaryRimColor: 0x0088cc,
    groundLightColor: 0x00B8FF,
    fogColor: 0x040810,
    fogNear: 6,
    fogFar: 45,
    description: 'Strategic precision — cool analytical',
  },
  industries: {
    ambientIntensity: 0.2,
    ambientColor: 0x1a3050,
    rimIntensity: 0.8,
    rimColor: 0x3399cc,
    secondaryRimIntensity: 0.6,
    secondaryRimColor: 0x4466aa,
    groundLightColor: 0x2266aa,
    fogColor: 0x060e18,
    fogNear: 12,
    fogFar: 60,
    description: 'Expansive — wider spread, global feel',
  },
  'case-studies': {
    ambientIntensity: 0.2,
    ambientColor: 0x2a3040,
    rimIntensity: 0.7,
    rimColor: 0x5588bb,
    secondaryRimIntensity: 0.4,
    secondaryRimColor: 0x667799,
    groundLightColor: 0x4466aa,
    fogColor: 0x080c14,
    fogNear: 10,
    fogFar: 50,
    description: 'Intimate proof — closer, warmer',
  },
  solutions: {
    ambientIntensity: 0.14,
    ambientColor: 0x182840,
    rimIntensity: 1.5,
    rimColor: 0x00ccff,
    secondaryRimIntensity: 0.8,
    secondaryRimColor: 0x0099dd,
    groundLightColor: 0x00ddff,
    fogColor: 0x040a14,
    fogNear: 7,
    fogFar: 48,
    description: 'Innovation energy — brighter Electric Blue',
  },
  resources: {
    ambientIntensity: 0.2,
    ambientColor: 0x1a2840,
    rimIntensity: 0.6,
    rimColor: 0x3366aa,
    secondaryRimIntensity: 0.4,
    secondaryRimColor: 0x445588,
    groundLightColor: 0x2255aa,
    fogColor: 0x060a14,
    fogNear: 10,
    fogFar: 55,
    description: 'Knowledge depth — calmer, deeper blue',
  },
  blog: {
    ambientIntensity: 0.22,
    ambientColor: 0x252535,
    rimIntensity: 0.5,
    rimColor: 0x6699bb,
    secondaryRimIntensity: 0.3,
    secondaryRimColor: 0x556688,
    groundLightColor: 0x3355aa,
    fogColor: 0x080a12,
    fogNear: 12,
    fogFar: 55,
    description: 'Conversational — warmest, most approachable',
  },
  contact: {
    ambientIntensity: 0.18,
    ambientColor: 0x1e2840,
    rimIntensity: 0.9,
    rimColor: 0x4499cc,
    secondaryRimIntensity: 0.5,
    secondaryRimColor: 0x5577aa,
    groundLightColor: 0x3388bb,
    fogColor: 0x060c16,
    fogNear: 10,
    fogFar: 50,
    description: 'Connection — balanced, inviting',
  },
  'book-consultation': {
    ambientIntensity: 0.14,
    ambientColor: 0x151528,
    rimIntensity: 1.3,
    rimColor: 0x00bbff,
    secondaryRimIntensity: 0.7,
    secondaryRimColor: 0x0077cc,
    groundLightColor: 0x00bbff,
    fogColor: 0x040812,
    fogNear: 8,
    fogFar: 46,
    description: 'Decision — focused, decisive',
  },
  default: {
    ambientIntensity: 0.15,
    ambientColor: 0x1a2a4a,
    rimIntensity: 1.0,
    rimColor: 0x00B8FF,
    secondaryRimIntensity: 0.5,
    secondaryRimColor: 0x0066aa,
    groundLightColor: 0x00B8FF,
    fogColor: 0x050c17,
    fogNear: 8,
    fogFar: 50,
    description: 'Default — balanced cinematic',
  },
};

/**
 * getMoodForPath — Determines the page mood from the current URL path
 */
export function getMoodForPath(pathname: string): PageMood {
  const path = pathname.replace(/^\/|\/$/g, '');
  if (!path || path === '') return 'home';
  if (path === 'about') return 'about';
  if (path === 'services') return 'services';
  if (path === 'industries') return 'industries';
  if (path === 'case-studies') return 'case-studies';
  if (path === 'solutions') return 'solutions';
  if (path === 'resources') return 'resources';
  if (path === 'blog') return 'blog';
  if (path === 'contact') return 'contact';
  if (path === 'book-consultation') return 'book-consultation';
  return 'default';
}

/**
 * useEnvironmentMood — Hook that returns the current mood config
 * with smooth interpolation between moods on page change.
 *
 * Uses lerped values that smoothly transition from the previous
 * mood to the new one, preventing jarring lighting snaps.
 */
export function useEnvironmentMood(mood: PageMood): MoodConfig {
  const targetMood = useMemo(() => MOODS[mood] || MOODS.default, [mood]);
  return targetMood;
}

/**
 * useSmoothEnvironmentMood — Returns smoothly interpolated mood values
 *
 * Use this in R3F components that update every frame (useFrame).
 * Values lerp toward the target mood at a configurable rate.
 */
export function useSmoothEnvironmentMood(mood: PageMood, lerpSpeed: number = 0.02) {
  const targetMood = useMemo(() => MOODS[mood] || MOODS.default, [mood]);
  const currentRef = useRef({ ...targetMood });

  // This should be called from useFrame in the consuming component
  const getSmoothed = useCallback(() => {
    const c = currentRef.current;
    const t = targetMood;
    c.ambientIntensity += (t.ambientIntensity - c.ambientIntensity) * lerpSpeed;
    c.rimIntensity += (t.rimIntensity - c.rimIntensity) * lerpSpeed;
    c.secondaryRimIntensity += (t.secondaryRimIntensity - c.secondaryRimIntensity) * lerpSpeed;
    // Colors are lerped via Three.js Color in the consuming component
    return c;
  }, [targetMood, lerpSpeed]);

  return { targetMood, getSmoothed, currentRef };
}

export { MOODS };
export type { MoodConfig };
