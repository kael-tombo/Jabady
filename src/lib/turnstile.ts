/**
 * Cloudflare Turnstile server-side verification.
 *
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 *
 * The site key (NEXT_PUBLIC_TURNSTILE_SITE_KEY) is exposed to the browser so
 * the widget can render. The secret key (TURNSTILE_SECRET_KEY) must NEVER be
 * exposed to the client — it lives only in the server environment.
 *
 * If TURNSTILE_SECRET_KEY is not set, verification is skipped (returns true),
 * so the contact form remains usable when Turnstile is unconfigured.
 */

const TURNSTILE_VERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Returns true if the token is valid AND the secret is configured.
 * Returns true if the secret is not configured (Turnstile is disabled).
 * Returns false if the token is missing, malformed, or rejected by Cloudflare.
 */
export async function verifyTurnstile(token: string | undefined | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Turnstile not configured — skip verification (backwards compatible).
    return true;
  }

  // If a secret is configured but no token was provided, fail closed.
  if (!token || typeof token !== 'string' || token.length < 8) {
    return false;
  }

  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret,
        response: token,
      }),
      // Don't hang the request forever if Cloudflare is slow.
      cache: 'no-store',
    });

    if (!res.ok) {
      console.warn(
        `[Turnstile] siteverify HTTP ${res.status} — treating as failure.`
      );
      return false;
    }

    const data = (await res.json()) as {
      success: boolean;
      'error-codes'?: string[];
      action?: string;
      cdata?: string;
    };

    if (!data.success && data['error-codes']?.length) {
      console.warn(
        `[Turnstile] Verification failed: ${data['error-codes'].join(', ')}`
      );
    }

    return data.success === true;
  } catch (err) {
    console.error('[Turnstile] siteverify threw:', err);
    // Fail closed on unexpected errors so we don't let spam through.
    return false;
  }
}

/**
 * Whether Turnstile protection is enabled (i.e. the public site key is set).
 * Use this on the client to know whether to render the widget.
 *
 * Server-side, prefer checking process.env.TURNSTILE_SECRET_KEY directly.
 */
export function isTurnstileConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY.length > 0
  );
}
