import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge must know the custom `--text-*` sizes from globals.css,
 * otherwise `text-h2` is treated as a colour and dropped next to `text-white`.
 */
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ['display', 'h1', 'h2', 'h3', 'lead'] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats an ISO date (YYYY-MM-DD) as "9 December 2026", independent of the viewer's time zone. */
export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
