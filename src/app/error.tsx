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
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#06B6D4]/10 flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#0A0A0F] mb-3">Something went wrong</h2>
        <p className="text-[#71717A] mb-8">
          We encountered an unexpected error. This has been logged and our team will investigate.
          You can try refreshing the page or going back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#0A0A0F] text-white font-semibold rounded-xl hover:bg-[#0A0A0F]/90 transition-colors"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-6 py-3 border border-[#0A0A0F]/10 text-[#0A0A0F] font-semibold rounded-xl hover:bg-white transition-colors"
          >
            Go to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
