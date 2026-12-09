import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { MANIFEST_ICON_SIZES } from '@/lib/app-icons';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.name,
    description: site.valueProposition,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a1628',
    theme_color: '#0a1628',
    icons: [
      { src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' },
      ...MANIFEST_ICON_SIZES.map((s) => ({ src: `/app-icon/${s}`, sizes: `${s}x${s}`, type: 'image/png' })),
    ],
  };
}
