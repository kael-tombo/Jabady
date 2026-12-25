import type { Metadata } from 'next';
import { absoluteUrl, pageTitle } from '@/config/site';
import { solutions } from '@/content/solutions';

/** Buyer pages outside the ecosystem catalog that exist in both languages: English at the path, French under /fr. */
/** Slugs only: the header loads this file in the browser, and the capability texts are long. locale-pages.test.ts checks the list. */
const capabilitySlugs = [
  'enterprise-ai-engineering', 'data-intelligence-engineering', 'enterprise-software-integration',
  'intelligent-automation', 'ai-infrastructure-operations', 'applied-industrial-intelligence',
] as const;

const buyerPages = ['/offers', '/solutions', '/capabilities', '/engagements', '/tools/roi-calculator', '/tools/maturity-assessment', '/contact', '/company/vision'] as const;
export type BilingualPage = (typeof buyerPages)[number] | `/solutions/${string}` | `/capabilities/${string}`;
export const bilingualPages: readonly BilingualPage[] = [
  ...buyerPages,
  ...solutions.map((s) => `/solutions/${s.slug}` as const),
  ...capabilitySlugs.map((s) => `/capabilities/${s}` as const),
];

export const isBilingualPage = (path: string): path is BilingualPage => (bilingualPages as readonly string[]).includes(path);

/** Every French page lives under /fr. */
export const isFrenchPath = (path: string | null) => /^\/fr(?:\/|$)/.test(path ?? '');

export const languageUrls = (path: BilingualPage) => ({ en: absoluteUrl(path), fr: absoluteUrl('/fr' + path) });

/** `ownImage`: the route has its own opengraph-image file, so no shared image is named here. */
export function localizedMetadata(path: BilingualPage, fr: boolean, title: string, description: string, { ownImage = false } = {}): Metadata {
  const images = ownImage ? {} : { images: ['/opengraph-image'] };
  const url = (fr ? '/fr' : '') + path;
  return {
    title: pageTitle(title), description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: { title, description, url, locale: fr ? 'fr_FR' : 'en_US', ...images },
    twitter: { card: 'summary_large_image', title, description, ...images },
  };
}
