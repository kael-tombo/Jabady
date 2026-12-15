import type { Metadata } from 'next';
import Link from 'next/link';
import { mainNav } from '@/config/navigation';
import { ButtonLink } from '@/components/site/ui';
import BrandSymbol from '@/components/site/BrandSymbol';

export const metadata: Metadata = { title: 'Page not found', alternates: null, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="on-dark bg-ink text-white">
      <div className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow text-accent">404</p>
          <h1 className="mt-5 text-h1 text-white">This page does not exist.</h1>
          <p className="mt-5 max-w-xl text-lead text-white/70">The page may have moved during our site restructuring. These sections are a good place to continue:</p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {mainNav.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block rounded-[3px] border border-white/20 px-4 py-2 text-sm text-white/80 hover:border-white hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
          <div className="mt-12"><ButtonLink href="/" variant="onDark">Back to home</ButtonLink></div>
        </div>
        <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <BrandSymbol />
        </div>
      </div>
    </div>
  );
}
