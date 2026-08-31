'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X, Check } from 'lucide-react';

type ConsentChoice = 'accepted' | 'rejected' | null;
const STORAGE_KEY = 'jabady:cookie-consent';

export default function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'accepted' || stored === 'rejected') {
        setChoice(stored);
      }
    } catch {
      // localStorage may be unavailable (private mode, etc.) — show banner
    }
  }, []);

  const decide = (next: 'accepted' | 'rejected') => {
    setChoice(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    // Dispatch a custom event so analytics can react
    window.dispatchEvent(new CustomEvent('jabady:cookie-consent', { detail: next }));
  };

  if (!mounted || choice !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-[100]"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E4E4E7] overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[#0A0A0F] to-[#06B6D4]" />
        <div className="p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] flex items-center justify-center flex-shrink-0">
              <Cookie className="w-5 h-5 text-[#06B6D4]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-[#0A0A0F] mb-1">
                We value your privacy
              </h3>
              <p className="text-xs text-[#71717A] leading-relaxed">
                We use cookies to enhance your browsing experience, analyze site traffic, and
                personalize content. By clicking &quot;Accept all&quot;, you consent to our use of
                cookies. Read our{' '}
                <Link
                  href="/legal/cookies"
                  className="text-[#06B6D4] hover:underline font-medium"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <button
              onClick={() => decide('rejected')}
              aria-label="Dismiss"
              className="p-1 -m-1 text-[#9CA3AF] hover:text-[#0A0A0F] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => decide('rejected')}
              className="flex-1 px-3 py-2 text-xs font-semibold text-[#71717A] bg-[#FAFAFA] rounded-lg hover:bg-[#E4E4E7]/40 transition-colors"
            >
              Reject all
            </button>
            <button
              onClick={() => decide('accepted')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0A0A0F] rounded-lg hover:bg-[#0A0A0F]/90 transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
