import { cn } from '@/lib/utils';

/**
 * Typographic JABADY wordmark. The cyan node beneath the final letter echoes
 * the circuit node on the "Y" of the official logo (public/logo-full.png).
 *
 * OWNER ACTION: the official fossa mark exists only as a raster on a light
 * background. Supply an SVG of the mark (and a "JABADY"-only lockup without
 * "CONSULTING") to use it in the header, footer and favicon.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex items-baseline text-[1.125rem] font-medium tracking-[0.22em]', className)}>
      JABAD<span className="relative">Y<span aria-hidden className="absolute -bottom-[7px] left-[calc(50%-0.11em)] size-[5px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_rgb(56_198_230/0.8)]" /></span>
    </span>
  );
}
