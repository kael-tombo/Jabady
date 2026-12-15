'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import type { Locale } from './client';
import { t } from './strings';
import { useConsent } from '@/lib/consent';
import { ASK_EVENT, type Ask } from './ask';

/** The panel (and its Markdown, cards and client) loads only when first opened. */
const ConciergePanel = dynamic(() => import('./ConciergePanel'), { ssr: false });

/** Assistant mark: a speech shape built from the site's circuit-node motif. */
export function AssistantMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.4c-.4.3-.8 0-.8-.4V16h.5A2.5 2.5 0 0 1 4 13.5v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8 10h3l1.5-2 1.5 4 1-2h1" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const subscribeNoop = () => () => {};

export default function ConciergeLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // The cookie banner occupies the same corner; the launcher appears once it is answered.
  const cookieChoice = useConsent();
  const [ask, setAsk] = useState<Ask | null>(null);
  const browser = useSyncExternalStore<Locale>(subscribeNoop, () => (navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'), () => 'en');

  // A French page opens a French chat, whatever the browser's language.
  const locale: Locale = /^\/fr(\/|$)/.test(pathname ?? '') ? 'fr' : browser;

  // Questions asked from the page (hero, Jabady AI section) open the panel and are sent there.
  useEffect(() => {
    const onAsk = (e: Event) => { setAsk((e as CustomEvent<Ask>).detail); setLoaded(true); setOpen(true); };
    window.addEventListener(ASK_EVENT, onAsk);
    return () => window.removeEventListener(ASK_EVENT, onAsk);
  }, []);

  // The cookie banner would cover the message field, so it waits until the chat closes (see globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute('data-chat-open', open);
    return () => document.documentElement.removeAttribute('data-chat-open');
  }, [open]);

  useEffect(() => {
    if (!open && loaded) launcherRef.current?.focus();
  }, [open, loaded]);

  if (pathname?.startsWith('/admin')) return null;
  const showButton = cookieChoice !== null && cookieChoice !== undefined;

  return (
    <>
      {loaded && open && <ConciergePanel initialLocale={locale} ask={ask} onClose={() => setOpen(false)} />}
      {showButton && <button
        ref={launcherRef}
        type="button"
        onClick={() => { setLoaded(true); setOpen((v) => !v); }}
        aria-label={open ? t(locale, 'close') : t(locale, 'open')}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`${open ? 'hidden sm:grid' : 'grid'} group fixed bottom-4 right-4 z-[56] size-14 place-items-center rounded-[6px] bg-ink text-white shadow-[0_10px_30px_-8px_rgb(10_22_40/0.55)] ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-offset-4 sm:bottom-6 sm:right-6`}
      >
        {open ? <X size={22} aria-hidden /> : <AssistantMark className="size-7" />}
        {!open && <span className="absolute right-1 top-1 size-2.5 rounded-full border-2 border-ink bg-accent" aria-hidden />}
      </button>}
    </>
  );
}
