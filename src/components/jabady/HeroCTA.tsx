'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getVariant, trackConversion, type Variant } from '@/lib/ab-test';

const EXPERIMENT_NAME = 'hero-cta';

// Variant copy — only the visible label changes between variants.
// Both variants route to the same destination and use identical styling
// so the test isolates the effect of the CTA copy itself.
const VARIANT_COPY: Record<Variant, string> = {
  A: 'Book a Free Consultation',
  B: 'Get Your AI Readiness Score',
};

/**
 * useSyncExternalStore plumbing — reads the assigned variant from
 * localStorage after hydration. The server snapshot returns 'A' so the
 * SSR markup matches the first client render (no hydration warning); the
 * actual assigned variant is applied once the client takes over.
 *
 * We also subscribe to the `storage` event so the variant updates live
 * if the user clears/reassigns it in another tab — handy for QA.
 */
function subscribeVariant(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getClientSnapshot(): Variant {
  return getVariant(EXPERIMENT_NAME);
}

function getServerSnapshot(): Variant {
  return 'A';
}

/**
 * HeroCTA — A/B-tested primary call-to-action in the hero section.
 *
 * Variant assignment is persisted in localStorage under
 * `jabady:ab:hero-cta` so a returning visitor always sees the same
 * variant. Click events fire `trackConversion()` which logs to the
 * console in dev — the lightweight hook a small team can extend with a
 * real analytics backend later.
 *
 * Visually identical to the previous static CTA — same destination,
 * same Tailwind classes, same arrow icon. Only the label text varies.
 */
export default function HeroCTA() {
  const variant = useSyncExternalStore(
    subscribeVariant,
    getClientSnapshot,
    getServerSnapshot,
  );

  const handleClick = () => {
    trackConversion(EXPERIMENT_NAME, variant);
  };

  return (
    <Link
      href="/book-consultation"
      onClick={handleClick}
      className="btn-ripple group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-xl shadow-[#0D3B2E]/15 hover:shadow-[#0D3B2E]/25 hover:-translate-y-0.5 text-base"
    >
      {VARIANT_COPY[variant]}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
}
