'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const CONSENT_KEY = 'jabady:cookie-consent';

/**
 * Loads third-party analytics only after the user accepts cookies.
 * - Vercel Analytics (always on, anonymized, no PII)
 * - Plausible (loaded only after consent)
 * - Sentry error tracking (always on — error tracking does not require consent under GDPR)
 */
export default function Analytics() {
  const [consent, setConsent] = useState<'accepted' | 'rejected' | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY);
      if (stored === 'accepted' || stored === 'rejected') {
        setConsent(stored);
      }
    } catch {
      // ignore
    }

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'accepted' | 'rejected'>).detail;
      setConsent(detail);
    };
    window.addEventListener('jabady:cookie-consent', handler);
    return () => window.removeEventListener('jabady:cookie-consent', handler);
  }, []);

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

  return (
    <>
      {/* Sentry — error tracking (always loaded; no PII) */}
      {sentryDsn && (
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
