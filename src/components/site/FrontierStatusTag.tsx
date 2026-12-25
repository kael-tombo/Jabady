import { frontierStatus } from '@/content/frontier';
import { frontierStatusFr } from '@/content/fr/frontier';
import type { FrontierStatus } from '@/content/types';
import { cn } from '@/lib/utils';

const tone: Record<FrontierStatus, { light: string; dark: string }> = {
  delivering: { light: 'bg-success/10 text-success', dark: 'bg-success/25 text-white' },
  extending: { light: 'bg-accent-ink/10 text-accent-ink', dark: 'bg-accent/15 text-accent' },
  exploring: { light: 'bg-paper-2 text-slate', dark: 'bg-white/10 text-white/80' },
};

/** Status label for a frontier area. The title attribute carries what the label promises. */
export default function FrontierStatusTag({ status, dark = false, fr = false }: { status: FrontierStatus; dark?: boolean; fr?: boolean }) {
  const s = (fr ? frontierStatusFr : frontierStatus)[status];
  return (
    <span
      title={s.meaning}
      className={cn(
        'inline-flex items-center rounded-[2px] px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]',
        dark ? tone[status].dark : tone[status].light,
      )}
    >
      {s.label}
    </span>
  );
}
