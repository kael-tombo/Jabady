import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * Brand lockup: the geometric fossa mark beside the JABADY wordmark.
 *
 * The mark is a transparent cut-out of assets/brand/source/fossa-geometric.png,
 * produced by scripts/build-brand-assets.mjs. Re-run that script after changing
 * the source artwork. It reads on both the navy header and light backgrounds.
 * The wordmark stays as live text so it inherits the surrounding colour.
 *
 * Pass `eager` for the header copy, which is always above the fold; the footer
 * copy loads lazily.
 */
export function Logo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Image
        src="/brand/fossa-mark.webp"
        alt=""
        width={172}
        height={160}
        loading={eager ? 'eager' : 'lazy'}
        className="h-9 w-auto"
      />
      <span className="text-[1.125rem] font-medium tracking-[0.22em]">JABADY</span>
    </span>
  );
}
