import type { Metadata } from 'next';
import { absoluteUrl } from '@/config/site';

/** Buyer pages outside the ecosystem catalog that exist in both languages: English at the path, French under /fr. */
export const bilingualPages = ['/offers', '/tools/roi-calculator', '/tools/maturity-assessment', '/contact', '/company/vision'] as const;
export type BilingualPage = (typeof bilingualPages)[number];

export const isBilingualPage = (path: string): path is BilingualPage => (bilingualPages as readonly string[]).includes(path);

export const languageUrls = (path: BilingualPage) => ({ en: absoluteUrl(path), fr: absoluteUrl('/fr' + path) });

export function localizedMetadata(path: BilingualPage, fr: boolean, title: string, description: string): Metadata {
  const url = (fr ? '/fr' : '') + path;
  return {
    title, description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: { title, description, url, locale: fr ? 'fr_FR' : 'en_US', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}
