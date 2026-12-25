import Link from 'next/link';
import type { FrontierArea } from '@/content/types';
import { frontierLinksFr } from '@/content/fr/frontier';
import FrontierStatusTag from './FrontierStatusTag';
import { cn } from '@/lib/utils';

/** "Where this is heading": frontier areas linked from a capability or industry. Renders nothing when there are none. */
export default function FrontierLinks({
  areas,
  fr = false,
  label = fr ? 'Vers où cela mène (EN)' : 'Where this is heading',
  dark = false,
  className,
}: { areas: FrontierArea[]; fr?: boolean; label?: string; dark?: boolean; className?: string }) {
  if (areas.length === 0) return null;
  return (
    <div className={className}>
      <p className="eyebrow">{label}</p>
      <ul className={cn('mt-4 border-t', dark ? 'border-line-dark' : 'border-line')}>
        {areas.map((a) => (
          <li key={a.slug} className={cn('border-b', dark ? 'border-line-dark' : 'border-line')}>
            <Link href={`/frontier/${a.slug}`} className="group flex items-center justify-between gap-4 py-3">
              <span className={cn(dark ? 'text-white/85 group-hover:text-white' : 'text-ink group-hover:text-accent-ink')}>{fr ? frontierLinksFr[a.slug] : a.title}</span>
              <FrontierStatusTag status={a.status} dark={dark} fr={fr} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
