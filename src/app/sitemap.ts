import {routes,pathFor} from '@/ecosystem/catalog';
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import { bilingualPages, isBilingualPage, languageUrls } from '@/lib/locale-pages';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { articles } from '@/content/insights';
import { frontierAreas } from '@/content/frontier';

// Bump when site content meaningfully changes.
const SITE_UPDATED = new Date('2026-12-24');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['/offers', 0.9],
    ['/company', 0.8],
    ['/company/vision', 0.7],
    ['/capabilities', 0.9],
    ['/solutions', 0.9],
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
    ...routes.map(path=>{
      const id=path.replace(/^\/fr(?=\/|$)/,'').slice(1);
      return {url:absoluteUrl(path),lastModified:SITE_UPDATED,alternates:{languages:{
        en:absoluteUrl(pathFor(id,false)),fr:absoluteUrl(pathFor(id,true))
      }}};
    }),
    ...pages.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: SITE_UPDATED, priority, ...(isBilingualPage(path) ? { alternates: { languages: languageUrls(path) } } : {}) })),
    ...bilingualPages.map((path) => ({ url: absoluteUrl('/fr' + path), lastModified: SITE_UPDATED, priority: 0.6, alternates: { languages: languageUrls(path) } })),
    ...capabilities.map((c) => ({ url: absoluteUrl(`/capabilities/${c.slug}`), lastModified: SITE_UPDATED, priority: 0.8, alternates: { languages: languageUrls(`/capabilities/${c.slug}`) } })),
    ...solutions.map((s) => ({ url: absoluteUrl(`/solutions/${s.slug}`), lastModified: SITE_UPDATED, priority: 0.8, alternates: { languages: languageUrls(`/solutions/${s.slug}`) } })),
    ...frontierAreas.map((a) => ({ url: absoluteUrl(`/frontier/${a.slug}`), lastModified: SITE_UPDATED, priority: 0.6 })),
    ...articles.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: new Date(a.date), priority: 0.6 })),
  ];
}
