import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * The Jabady symbol at illustration size, for dark backgrounds. Decorative: the
 * surrounding text carries the meaning, so it has an empty alt.
 */
export default function BrandSymbol({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/jabady-symbol-dark.svg"
      alt=""
      width={320}
      height={320}
      className={cn('h-auto w-full max-w-[320px]', className)}
    />
  );
}
