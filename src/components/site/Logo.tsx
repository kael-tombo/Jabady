import Image from 'next/image';
import { cn } from '@/lib/utils';

const SRC = '/brand/jabady-logo-dark.svg';

/**
 * The official one-line JABADY TECHNOLOGY logo for dark backgrounds, copied
 * unmodified from brand kit v6 by scripts/build-brand-assets.mjs. The wordmark is
 * part of the drawing: the brand rules forbid resetting it in live text.
 *
 * The empty alt is deliberate: every use sits in a labelled link or beside the
 * name. The negative margin cancels the file's built-in clear space so the
 * symbol lines up with the page grid.
 *
 * Pass `compactOnMobile` for the header, where the full name does not fit beside
 * the menu on a phone; it is above the fold, so it also loads at once.
 */
export function Logo({ className, compactOnMobile = false }: { className?: string; compactOnMobile?: boolean }) {
  if (compactOnMobile) {
    return (
      <picture>
        <source media="(max-width: 639px)" srcSet="/brand/jabady-logo-compact-dark.svg" width={536} height={168} />
        <img src={SRC} alt="" width={337} height={64} className={cn('-ml-1 h-11 w-auto max-w-none', className)} />
      </picture>
    );
  }
  return <Image src={SRC} alt="" width={337} height={64} className={cn('w-auto max-w-none', className)} />;
}
