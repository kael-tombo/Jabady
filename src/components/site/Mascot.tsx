import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * The fossa mascot, a transparent cut-out of assets/brand/source/fossa-mascot.png
 * (see scripts/build-brand-assets.mjs). Decorative: the surrounding text carries
 * the meaning, so it has an empty alt.
 */
export default function Mascot({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/fossa-mascot.webp"
      alt=""
      width={735}
      height={720}
      sizes="(min-width: 1024px) 360px, 0px"
      className={cn('h-auto w-full max-w-[360px]', className)}
    />
  );
}
