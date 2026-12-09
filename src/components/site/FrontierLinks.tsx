import Link from 'next/link';
import type { FrontierArea } from '@/content/types';
import FrontierStatusTag from './FrontierStatusTag';
import { cn } from '@/lib/utils';

/** "Where this is heading": frontier areas linked from a capability or industry. Renders nothing when there are none. */
export default function FrontierLinks({
  areas,
  label = 'Where this is heading',
  dark = false,
  className,
}: { areas: FrontierArea[]; label?: string; dark?: boolean; className?: string }) {
  if (areas.length === 0) return null;
  return (
    <div className={className}>
      <p className="eyebrow">{label}</p>
      <ul className={cn('mt-4 border-t', dark ? 'border-line-dark' : 'border-line')}>
        {areas.map((a) => (
          <li key={a.slug} className={cn('border-b', dark ? 'border-line-dark' : 'border-line')}>
            <Link href={`/frontier/${a.slug}`} className="group flex items-center justify-between gap-4 py-3">
              <span className={cn(dark ? 'text-white/85 group-hover:text-white' : 'text-ink group-hover:text-accent-ink')}>{a.title}</span>
              <FrontierStatusTag status={a.status} dark={dark} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
