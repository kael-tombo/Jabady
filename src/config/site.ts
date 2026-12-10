/**
 * Single source of truth for company identity and contact details.
 *
 * FACTUAL INTEGRITY RULES (see docs/CONTENT-INTEGRITY.md):
 * - Nothing in this file may state a fact the company has not confirmed.
 * - Contact channels are only rendered when the matching env var is set.
 *   No placeholder phone numbers, addresses or office locations.
 * - Company metrics (clients, projects, team size, countries) are deliberately
 *   absent. Add them here only once they are verified.
 */

const env = process.env;

function clean(value: string | undefined): string | undefined {
  const v = value?.trim();
  return v ? v : undefined;
}

export const site = {
  name: 'JABADY',
  legalName: clean(env.NEXT_PUBLIC_LEGAL_NAME), // e.g. registered company name — unset until confirmed
  tagline: 'Engineering the Intelligent Future.',
  /** The home page headline: what we do, in words a buyer would use. */
  headline: 'AI systems that run inside real operations.',
  valueProposition:
    'We design, build and run AI, data and automation systems for enterprises and industrial operations.',
  narrative:
    'Every engagement starts with a fixed-scope offer and an early exit, so you see evidence on your own data before you commit to a build.',
  pillarsLine: 'Enterprise AI. Data Intelligence. Industrial Intelligence. Technology Engineering.',
  /** Entity definition used for SEO / answer engines. Keep consistent everywhere. */
  description:
    'JABADY is a technology and intelligence company that designs, builds and operates intelligent systems: enterprise AI, data and decision intelligence, industrial intelligence, intelligent automation and enterprise software engineering. It is extending into edge and physical AI, energy technology, robotics, embedded electronics and quantum technologies.',
  url: (clean(env.NEXT_PUBLIC_SITE_URL) ?? 'https://jabady.vercel.app').replace(/\/$/, ''),
  locale: 'en',
  /** Languages the content architecture is prepared for. Only `en` is published. */
  plannedLocales: ['en', 'fr'] as const,
  contact: {
    /** Public inbox. Rendered only when configured — the contact form is the primary channel. */
    email: clean(env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Phone / WhatsApp intentionally unsupported until a real number exists. */
    responseCommitment: 'We reply to every qualified inquiry, usually within two business days.',
  },
  social: {
    linkedin: clean(env.NEXT_PUBLIC_LINKEDIN_URL),
    github: clean(env.NEXT_PUBLIC_GITHUB_URL),
    x: clean(env.NEXT_PUBLIC_X_URL),
  },
} as const;

export const socialLinks = Object.entries(site.social)
  .filter((entry): entry is [string, string] => Boolean(entry[1]))
  .map(([network, href]) => ({ network, href }));

export function absoluteUrl(path = '/'): string {
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Search results cut titles at about 60 characters. */
export const MAX_TITLE_LENGTH = 60;

/**
 * A page title for metadata: uses the " | JABADY" template when the result
 * fits in a search result, and the bare title when the suffix would push it
 * past the cut-off, so the words that describe the page are not truncated.
 */
export function pageTitle(title: string): string | { absolute: string } {
  return `${title} | ${site.name}`.length > MAX_TITLE_LENGTH ? { absolute: title } : title;
}
