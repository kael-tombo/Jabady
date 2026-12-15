'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { X } from 'lucide-react';
import { setConsent, useConsent } from '@/lib/consent';

/** Asks for consent to optional analytics only. Hidden during SSR and once a choice exists. */
export default function CookieConsent() {
  const choice = useConsent();
  const fr = /^\/fr(?:\/|$)/.test(usePathname());
  const decide = setConsent;

  if (choice !== null) return null; // undefined (server) or already decided

  return (
    <div
      role="region"
      lang={fr?'fr':'en'} aria-label={fr?'Consentement':'Cookie consent'}
      className="cookie-banner fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-sm"
    >
      <div className="rounded-[4px] border border-line bg-white p-4 sm:p-5 shadow-[0_24px_48px_-16px_rgb(10_22_40/0.35)]">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-medium text-ink">{fr?'Mesure d’audience facultative':'Optional analytics'}</p>
          <button onClick={() => decide('rejected')} aria-label={fr?'Fermer et refuser':'Dismiss and decline optional analytics'} className="-m-1 p-1 text-mist hover:text-ink">
            <X aria-hidden className="size-4" />
          </button>
        </div>
        <p className="mt-1.5 text-[0.8125rem] leading-snug text-slate sm:mt-2 sm:leading-relaxed">
          {fr?'Avec votre accord, nous mesurons la fréquentation et les erreurs du site, sans publicité.':'Allow usage and error reporting to help improve the site. Never for advertising.'}{' '}
          <Link href="/legal/cookies" className="text-accent-ink underline">{fr?'Politique (EN)':'Cookie policy'}</Link>
        </p>
        <div className="mt-3 flex gap-2 sm:mt-4">
          <button onClick={() => decide('rejected')} className="min-h-10 flex-1 rounded-[3px] border border-line-strong text-sm text-ink hover:border-ink">
            {fr?'Refuser':'Decline'}
          </button>
          <button onClick={() => decide('accepted')} className="min-h-10 flex-1 rounded-[3px] bg-ink text-sm font-medium text-white hover:bg-ink-3">
            {fr?'Accepter':'Accept'}
          </button>
        </div>
      </div>
    </div>
  );
}
