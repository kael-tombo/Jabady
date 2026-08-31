/**
 * Environment variable validation — runs at import time.
 * Logs warnings (not errors) for missing optional vars.
 * Required vars throw immediately.
 */

const REQUIRED_ENV = ['DATABASE_URL'] as const;

const OPTIONAL_ENV = [
  'RESEND_API_KEY',
  'CONTACT_EMAIL_TO',
  'NEXT_PUBLIC_CALENDLY_URL',
  'NEXT_PUBLIC_PLAUSIBLE_DOMAIN',
  'NEXT_PUBLIC_SENTRY_DSN',
  'NEXT_PUBLIC_PHONE',
  'NEXT_PUBLIC_PHONE_HREF',
  'NEXT_PUBLIC_EMAIL',
  'NEXT_PUBLIC_WHATSAPP',
  'NEXT_PUBLIC_ADDRESS',
  'NEXT_PUBLIC_LINKEDIN',
  // Cloudflare Turnstile — both keys are optional, but if one is set the
  // other should be too (a public site key with no secret is useless, and
  // a secret with no site key means the form can never produce a token).
  'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
  'TURNSTILE_SECRET_KEY',
] as const;

/** Check required env vars exist — throw on missing */
export function validateEnv(): void {
  const missing = REQUIRED_ENV.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}. ` +
        'Check your .env file.'
    );
  }
}

/** Log warnings for missing optional env vars */
export function warnMissingEnv(): void {
  const missing = OPTIONAL_ENV.filter((key) => !process.env[key]);

  if (missing.length > 0 && process.env.NODE_ENV !== 'production') {
    console.warn(
      `[env] Optional environment variables not set: ${missing.join(', ')}. ` +
        'Some features (email, analytics, scheduling) will be limited.'
    );
  }

  // Sanity-check Turnstile config — both keys should be set together.
  const hasSiteKey = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const hasSecret = Boolean(process.env.TURNSTILE_SECRET_KEY);
  if (hasSiteKey !== hasSecret && process.env.NODE_ENV !== 'production') {
    console.warn(
      '[env] Cloudflare Turnstile is misconfigured: only one of ' +
        'NEXT_PUBLIC_TURNSTILE_SITE_KEY / TURNSTILE_SECRET_KEY is set. ' +
        'Set both (or neither) for bot protection to work.'
    );
  }
}

/** Get a required env var or throw */
export function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

/** Get an optional env var with a fallback */
export function getEnv(key: string, fallback = ''): string {
  return process.env[key] || fallback;
}
