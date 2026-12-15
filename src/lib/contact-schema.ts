/**
 * Shared contact-form schema and validation, used by the client form and
 * the /api/contact route so the rules can never drift apart.
 */

export const projectTypes = [
  'AI & enterprise transformation',
  'Enterprise AI system',
  'Data & industrial intelligence',
  'Managed AI & technology operations',
  'Software or platform development',
  'Frontier technology or research partnership',
  'Partnership inquiry',
  'Other',
] as const;

export type ProjectType = (typeof projectTypes)[number];

/** Pre-selected from Frontier pages: robotics, electronics, quantum and other horizon areas. */
export const FRONTIER_PROJECT_TYPE: ProjectType = 'Frontier technology or research partnership';

/** Project types recorded as partnership leads rather than client projects. */
export const partnershipProjectTypes: readonly ProjectType[] = ['Partnership inquiry', FRONTIER_PROJECT_TYPE];

/** Engagement family slug → the project type it pre-selects on the contact form. */
export const projectTypeForEngagement: Record<string, ProjectType> = {
  'ai-enterprise-transformation': 'AI & enterprise transformation',
  'enterprise-ai-systems': 'Enterprise AI system',
  'data-industrial-intelligence': 'Data & industrial intelligence',
  'managed-ai-technology-operations': 'Managed AI & technology operations',
  'proprietary-software-platforms': 'Software or platform development',
};

/** Accepts only a known project type, so a crafted ?type= can never inject a value. */
export function parseProjectType(value: unknown): ProjectType | undefined {
  return typeof value === 'string' && (projectTypes as readonly string[]).includes(value) ? (value as ProjectType) : undefined;
}

/** Link to the contact form in the reader's language, pre-selecting a project type when one applies. */
export function contactHref(type?: ProjectType, fr = false): string {
  const path = fr ? '/fr/contact' : '/contact';
  return type ? `${path}?type=${encodeURIComponent(type)}` : path;
}

export const timelines = ['Exploring options', 'Within 3 months', '3–6 months', 'More than 6 months'] as const;

export const budgetRanges = [
  'Prefer not to say',
  'Under USD 10k',
  'USD 10k–50k',
  'USD 50k–150k',
  'Above USD 150k',
] as const;

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  projectType: string;
  challenge: string;
  timeline: string;
  budget?: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const LIMITS = { name: 120, email: 200, company: 160, challenge: 5000, challengeMin: 20 } as const;

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

/** Normalizes raw input and returns either clean data or field errors. */
export function validateContact(raw: Record<string, unknown>):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactErrors } {
  const data: ContactInput = {
    name: str(raw.name),
    email: str(raw.email).toLowerCase(),
    company: str(raw.company),
    projectType: str(raw.projectType),
    challenge: str(raw.challenge),
    timeline: str(raw.timeline),
    budget: str(raw.budget) || undefined,
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = 'Please enter your name.';
  else if (data.name.length > LIMITS.name) errors.name = 'Name is too long.';

  if (!data.email) errors.email = 'Please enter your professional email.';
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';

  if (!data.company) errors.company = 'Please enter your company or organization.';
  else if (data.company.length > LIMITS.company) errors.company = 'Company name is too long.';

  if (!(projectTypes as readonly string[]).includes(data.projectType)) errors.projectType = 'Please choose a project type.';
  if (!(timelines as readonly string[]).includes(data.timeline)) errors.timeline = 'Please choose a timeline.';
  if (data.budget && !(budgetRanges as readonly string[]).includes(data.budget)) errors.budget = 'Please choose a valid budget range.';

  if (data.challenge.length < LIMITS.challengeMin) errors.challenge = `Please describe the challenge in at least ${LIMITS.challengeMin} characters.`;
  else if (data.challenge.length > LIMITS.challenge) errors.challenge = 'Description is too long.';

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
