import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Brand pieces for next/og share images, which cannot read the site's CSS or
 * fetch from the site while it is being built. Colours mirror globals.css.
 */
export const OG = { ink: '#081426', canopy: '#0b2621', accent: '#35d9dd', muted: '#b3a68c' } as const;

export const OG_BACKGROUND = `linear-gradient(135deg, ${OG.ink} 45%, ${OG.canopy} 100%)`;

/** Header logo for dark backgrounds, with the size that keeps its proportions at the given height. */
export async function ogLogo(height = 84) {
  const svg = await readFile(join(process.cwd(), 'public/brand/jabady-logo-dark.svg'));
  const [, w, h] = svg.toString('utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) ?? [];
  if (!w || !h) throw new Error('The header logo has no usable viewBox');
  return { src: `data:image/svg+xml;base64,${svg.toString('base64')}`, width: Math.round((height * Number(w)) / Number(h)), height };
}

export async function ogFonts() {
  const [regular, semibold] = await Promise.all([
    readFile(join(process.cwd(), 'assets/brand/kit-v6/fonts/Inter-Regular.ttf')),
    readFile(join(process.cwd(), 'assets/brand/kit-v6/fonts/Inter-SemiBold.ttf')),
  ]);
  return [
    { name: 'Inter', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: semibold, weight: 600 as const, style: 'normal' as const },
  ];
}
