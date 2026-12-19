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
  /** Short name, for page-title suffixes and running text. */
  name: 'JABADY',
  /** Full brand name since brand kit v6. Not a registered company name: see legalName. */
  brandName: 'Jabady Technology',
  legalName: clean(env.NEXT_PUBLIC_LEGAL_NAME), // e.g. registered company name — unset until confirmed
  tagline: 'Engineering Tomorrow.',
  /** The home page headline: what we do, in words a buyer would use. */
  headline: 'Born in Madagascar. Built for the world.',
  valueProposition:
    'We build AI, data and software systems for organizations that run real operations, designed for real conditions: dropped connections, incomplete data, several languages and tight budgets.',
  narrative:
    'Every engagement starts with a fixed-scope offer and an early exit, so you see evidence on your own data before you commit to a build.',
  pillarsLine: 'Intelligence. Engineering. Science. Impact.',
  /** Entity definition used for SEO / answer engines. Keep consistent everywhere. */
  description:
    'Jabady Technology is an engineering and research company from Madagascar. It builds AI, data and software systems designed for real operating conditions.',
  url: (clean(env.NEXT_PUBLIC_SITE_URL) ?? 'https://www.jabady-ai.com').replace(/\/$/, ''),
  locale: 'en',
  /** Languages the content architecture is prepared for. English and French discovery. */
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
