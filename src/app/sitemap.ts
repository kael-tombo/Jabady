import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { articles } from '@/content/insights';
import { frontierAreas } from '@/content/frontier';

// Bump when site content meaningfully changes.
const SITE_UPDATED = new Date('2026-12-10');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['/', 1],
    ['/offers', 0.9],
    ['/company', 0.8],
    ['/company/vision', 0.7],
    ['/capabilities', 0.9],
    ['/solutions', 0.9],
    ['/industries', 0.8],
    ['/engagements', 0.7],
    ['/products-labs', 0.7],
    ['/frontier', 0.7],
    ['/insights', 0.7],
    ['/newsletter', 0.4],
    ['/tools/roi-calculator', 0.6],
    ['/tools/maturity-assessment', 0.6],
    ['/contact', 0.8],
    ['/company/careers', 0.4],
    ['/legal/privacy', 0.2],
    ['/legal/terms', 0.2],
    ['/legal/cookies', 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: SITE_UPDATED, priority })),
    ...capabilities.map((c) => ({ url: absoluteUrl(`/capabilities/${c.slug}`), lastModified: SITE_UPDATED, priority: 0.8 })),
    ...solutions.map((s) => ({ url: absoluteUrl(`/solutions/${s.slug}`), lastModified: SITE_UPDATED, priority: 0.8 })),
    ...frontierAreas.map((a) => ({ url: absoluteUrl(`/frontier/${a.slug}`), lastModified: SITE_UPDATED, priority: 0.6 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: new Date(a.date), priority: 0.6 })),
  ];
}
