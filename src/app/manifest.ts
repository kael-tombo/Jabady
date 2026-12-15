import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

/** Icons are built from brand kit v6 by scripts/build-brand-assets.mjs. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brandName} — ${site.tagline}`,
    short_name: site.name,
    description: site.valueProposition,
    start_url: '/',
    display: 'standalone',
    background_color: '#081426',
    theme_color: '#081426',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
