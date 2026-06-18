'use client';

import { useEffect } from 'react';

/**
 * Global error boundary for the Next.js app.
 * Catches runtime errors and displays a user-friendly recovery UI.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#00B8FF]/10 flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00B8FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#0B1F3B] mb-3">Something went wrong</h2>
        <p className="text-[#6B7280] mb-8">
          We encountered an unexpected error. This has been logged and our team will investigate.
          You can try refreshing the page or going back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#0B1F3B] text-white font-semibold rounded-xl hover:bg-[#0B1F3B]/90 transition-colors"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-6 py-3 border border-[#0B1F3B]/10 text-[#0B1F3B] font-semibold rounded-xl hover:bg-white transition-colors"
          >
            Go to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
