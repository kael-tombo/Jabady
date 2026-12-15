'use client';

import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import Script from 'next/script';
import { useConsent } from '@/lib/consent';

/**
 * Loads third-party analytics only after the user accepts cookies.
 * - Vercel Analytics (optional)
 * - Plausible (loaded only after consent, if NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set)
 * - Sentry error tracking (only if NEXT_PUBLIC_SENTRY_DSN is set)
 */
export default function Analytics() {
  const consent = useConsent();

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

  return (
    <>
      {consent === 'accepted' && <VercelAnalytics />}
      {consent === 'accepted' && sentryDsn && (
        <Script
          id="sentry-loader"
          src="https://browser.sentry-cdn.com/7.118.0/bundle.tracing.min.js"
          strategy="afterInteractive"
          onLoad={() => {
            // @ts-expect-error Sentry attaches to window
            if (window.Sentry) {
              // @ts-expect-error Sentry attaches to window
              window.Sentry.init({
                dsn: sentryDsn,
                tracesSampleRate: 0.1,
                environment: process.env.NODE_ENV,
              });
            }
          }}
        />
      )}

      {/* Plausible — loaded only after consent */}
      {consent === 'accepted' && plausibleDomain && (
        <Script
          id="plausible-loader"
          src="https://plausible.io/js/script.js"
          data-domain={plausibleDomain}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
