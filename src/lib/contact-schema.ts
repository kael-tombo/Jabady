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
  'Partnership inquiry',
  'Other',
] as const;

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
