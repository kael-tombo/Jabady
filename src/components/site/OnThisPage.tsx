'use client';

import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Sticky "On this page" menu for long reference pages, below the lg breakpoint
 * only (wider screens see the whole page structure at once). The list opens
 * over the content rather than pushing it down, and closes when a section is
 * chosen or on Escape. globals.css raises scroll-padding while it is present so
 * jumped-to headings land below the header and this bar.
 */
export default function OnThisPage({ items, fr = false }: { items: { id: string; title: string }[]; fr?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute('open');

  return (
    <nav aria-label={fr ? 'Sur cette page' : 'On this page'} className="on-this-page sticky top-[4.25rem] z-40 border-b border-line bg-white/95 backdrop-blur lg:hidden">
      <details
        ref={ref}
        className="group container-x relative"
        onKeyDown={(e) => {
          if (e.key !== 'Escape' || !ref.current?.open) return;
          e.stopPropagation();
          close();
          ref.current.querySelector('summary')?.focus();
        }}
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
          {fr ? 'Sur cette page' : 'On this page'}
          <ChevronDown aria-hidden className="size-4 text-mist transition-transform group-open:rotate-180" />
        </summary>
        <ul className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-3 shadow-[0_16px_32px_-16px_rgb(10_22_40/0.3)] sm:px-8">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} onClick={close} className="flex min-h-11 items-center border-t border-line text-[0.9375rem] text-graphite hover:text-accent-ink">
                {it.title}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
