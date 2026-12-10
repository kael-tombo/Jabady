import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Offer } from '@/content/types';

/** Compact offer summary that links to the offer's section on /offers. */
export default function OfferCard({ offer, index, dark = false }: { offer: Offer; index?: number; dark?: boolean }) {
  return (
    <Link
      href={`/offers#${offer.slug}`}
      className={`group flex h-full flex-col p-6 transition-colors sm:p-7 ${dark ? 'bg-ink hover:bg-ink-2' : 'bg-white hover:bg-paper'}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`font-mono text-xs ${dark ? 'text-accent' : 'text-accent-ink'}`}>
          {index !== undefined ? `${String(index + 1).padStart(2, '0')} · ` : ''}{offer.duration}
        </span>
        <ArrowUpRight aria-hidden className={`size-4 transition-colors ${dark ? 'text-white/40 group-hover:text-accent' : 'text-mist group-hover:text-accent-ink'}`} />
      </div>
      <h3 className={`mt-6 text-h3 ${dark ? 'text-white' : ''}`}>{offer.title}</h3>
      <p className={`mt-3 flex-1 text-[0.9375rem] leading-relaxed ${dark ? 'text-white/65' : 'text-slate'}`}>{offer.summary}</p>
      <p className={`mt-6 border-t pt-4 text-sm leading-relaxed ${dark ? 'border-line-dark text-white/80' : 'border-line text-graphite'}`}>
        <span className="eyebrow mb-1 block">You end with</span>
        {offer.outcome}
      </p>
    </Link>
  );
}
