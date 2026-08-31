'use client';

import { useEffect } from 'react';

/**
 * Global error boundary for the Next.js app.
 * Catches runtime errors and displays a user-friendly recovery UI.
 * Sends errors to Sentry if configured.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to console
    console.error('Application error:', error);

    // Send to Sentry if available
    const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (sentryDsn && typeof window !== 'undefined') {
      // @ts-expect-error Sentry may be loaded via Analytics component
      if (window.Sentry) {
        // @ts-expect-error Sentry attaches to window
        window.Sentry.captureException(error);
      }
    }
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F6F1] px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#0D3B2E] mb-3">Something went wrong</h2>
        <p className="text-[#5C6B64] mb-8">
          We encountered an unexpected error. This has been logged and our team will investigate.
          You can try refreshing the page or going back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-colors"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-6 py-3 border border-[#0D3B2E]/10 text-[#0D3B2E] font-semibold rounded-xl hover:bg-white transition-colors"
          >
            Go to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
