import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('env helpers', () => {
  let originalEnv: NodeJS.ProcessEnv;
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    originalEnv = { ...process.env };
    // Clear all the env vars we care about so each test starts clean.
    delete process.env.DATABASE_URL;
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_EMAIL_TO;
    delete process.env.NEXT_PUBLIC_CALENDLY_URL;
    delete process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
    delete process.env.NEXT_PUBLIC_SENTRY_DSN;
    delete process.env.NEXT_PUBLIC_PHONE;
    delete process.env.NEXT_PUBLIC_PHONE_HREF;
    delete process.env.NEXT_PUBLIC_EMAIL;
    delete process.env.NEXT_PUBLIC_WHATSAPP;
    delete process.env.NEXT_PUBLIC_ADDRESS;
    delete process.env.NEXT_PUBLIC_LINKEDIN;
    delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    delete process.env.TURNSTILE_SECRET_KEY;
    vi.stubEnv('NODE_ENV', 'test');
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.resetModules();
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.unstubAllEnvs();
    warnSpy.mockRestore();
  });

  describe('validateEnv', () => {
    it('throws when DATABASE_URL is missing', async () => {
      const { validateEnv } = await import('@/lib/env');
      expect(() => validateEnv()).toThrow(/DATABASE_URL/);
    });

    it('does not throw when DATABASE_URL is present', async () => {
      process.env.DATABASE_URL = 'postgresql://user:pass@localhost:5432/db';
      const { validateEnv } = await import('@/lib/env');
      expect(() => validateEnv()).not.toThrow();
    });
  });

  describe('warnMissingEnv', () => {
    it('warns when optional env vars are missing (non-production)', async () => {
      const { warnMissingEnv } = await import('@/lib/env');
      warnMissingEnv();
      expect(warnSpy).toHaveBeenCalled();
      const warned = warnSpy.mock.calls[0]?.[0] as string;
      expect(warned).toMatch(/Optional environment variables not set/);
      // Should mention at least the resend / contact vars we deleted
      expect(warned).toMatch(/RESEND_API_KEY/);
      expect(warned).toMatch(/CONTACT_EMAIL_TO/);
    });

    it('does not warn when all optional env vars are set', async () => {
      process.env.RESEND_API_KEY = 're_test';
      process.env.CONTACT_EMAIL_TO = 'founders@jabady.com';
      process.env.NEXT_PUBLIC_CALENDLY_URL = 'https://cal.com/x';
      process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN = 'jabady.com';
      process.env.NEXT_PUBLIC_SENTRY_DSN = 'https://sentry.io/x';
      process.env.NEXT_PUBLIC_PHONE = '+1 555';
      process.env.NEXT_PUBLIC_PHONE_HREF = '+1555';
      process.env.NEXT_PUBLIC_EMAIL = 'hi@jabady.com';
      process.env.NEXT_PUBLIC_WHATSAPP = 'https://wa.me/1';
      process.env.NEXT_PUBLIC_ADDRESS = 'Earth';
      process.env.NEXT_PUBLIC_LINKEDIN = 'https://linkedin.com/company/jabady';
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = '1x00000000000000000000AA';
      process.env.TURNSTILE_SECRET_KEY = '1x0000000000000000000000000000000AA';

      const { warnMissingEnv } = await import('@/lib/env');
      warnMissingEnv();
      expect(warnSpy).not.toHaveBeenCalled();
    });

    it('stays silent in production even when vars are missing', async () => {
      vi.stubEnv('NODE_ENV', 'production');
      const { warnMissingEnv } = await import('@/lib/env');
      warnMissingEnv();
      expect(warnSpy).not.toHaveBeenCalled();
    });

    it('warns when Turnstile is only partially configured', async () => {
      // Set all optional vars so the "missing optional" warning is silenced,
      // then deliberately set only the Turnstile site key (no secret).
      process.env.RESEND_API_KEY = 're_test';
      process.env.CONTACT_EMAIL_TO = 'founders@jabady.com';
      process.env.NEXT_PUBLIC_CALENDLY_URL = 'https://cal.com/x';
      process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN = 'jabady.com';
      process.env.NEXT_PUBLIC_SENTRY_DSN = 'https://sentry.io/x';
      process.env.NEXT_PUBLIC_PHONE = '+1 555';
      process.env.NEXT_PUBLIC_PHONE_HREF = '+1555';
      process.env.NEXT_PUBLIC_EMAIL = 'hi@jabady.com';
      process.env.NEXT_PUBLIC_WHATSAPP = 'https://wa.me/1';
      process.env.NEXT_PUBLIC_ADDRESS = 'Earth';
      process.env.NEXT_PUBLIC_LINKEDIN = 'https://linkedin.com/company/jabady';
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = '1x00000000000000000000AA';
      // TURNSTILE_SECRET_KEY intentionally unset

      const { warnMissingEnv } = await import('@/lib/env');
      warnMissingEnv();
      expect(warnSpy).toHaveBeenCalled();
      // Two warns should fire: one for the missing optional env var
      // (TURNSTILE_SECRET_KEY) and one for the partial Turnstile config.
      const allWarns = warnSpy.mock.calls.map((c: unknown[]) => String(c[0]));
      const misconfiguredWarn = allWarns.find((w: string) => /misconfigured/i.test(w));
      expect(misconfiguredWarn).toBeDefined();
      expect(misconfiguredWarn).toMatch(/Cloudflare Turnstile/i);
    });
  });

  describe('requireEnv', () => {
    it('returns the value when set', async () => {
      process.env.MY_REQUIRED_VAR = 'hello';
      const { requireEnv } = await import('@/lib/env');
      expect(requireEnv('MY_REQUIRED_VAR')).toBe('hello');
    });

    it('throws when missing', async () => {
      const { requireEnv } = await import('@/lib/env');
      expect(() => requireEnv('MISSING_VAR_XYZ')).toThrow(/MISSING_VAR_XYZ/);
    });
  });

  describe('getEnv', () => {
    it('returns the value when set', async () => {
      process.env.MY_OPTIONAL_VAR = 'world';
      const { getEnv } = await import('@/lib/env');
      expect(getEnv('MY_OPTIONAL_VAR')).toBe('world');
    });

    it('returns fallback when missing', async () => {
      const { getEnv } = await import('@/lib/env');
      expect(getEnv('MISSING_OPTIONAL_XYZ', 'default')).toBe('default');
    });

    it('returns empty string by default', async () => {
      const { getEnv } = await import('@/lib/env');
      expect(getEnv('MISSING_OPTIONAL_XYZ')).toBe('');
    });
  });
});
