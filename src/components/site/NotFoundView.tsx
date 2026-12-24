'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNav, mainNavFr } from '@/config/navigation';
import { isFrenchPath } from '@/lib/locale-pages';
import { ButtonLink } from './ui';
import BrandSymbol from './BrandSymbol';

/** The 404 message, in French under /fr. The path is only known here: not-found.tsx receives no props. */
export default function NotFoundView() {
  const fr = isFrenchPath(usePathname());
  return (
    <div lang={fr ? 'fr' : undefined} className="on-dark bg-ink text-white">
      <div className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow text-accent">404</p>
          <h1 className="mt-5 text-h1 text-white">{fr ? 'Cette page n’existe pas.' : 'This page does not exist.'}</h1>
          <p className="mt-5 max-w-xl text-lead text-white/70">{fr ? 'Elle a peut-être changé d’adresse. Vous pouvez continuer par l’une de ces rubriques\u00a0:' : 'The page may have moved during our site restructuring. These sections are a good place to continue:'}</p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {(fr ? mainNavFr : mainNav).map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block rounded-[3px] border border-white/20 px-4 py-2 text-sm text-white/80 hover:border-white hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
          <div className="mt-12"><ButtonLink href={fr ? '/fr' : '/'} variant="onDark">{fr ? 'Retour à l’accueil' : 'Back to home'}</ButtonLink></div>
        </div>
        <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
          <BrandSymbol />
        </div>
      </div>
    </div>
  );
}
