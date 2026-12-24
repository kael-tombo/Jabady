'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { isFrenchPath } from '@/lib/locale-pages';

/** `retry` fetches the page again; `reset` would only re-render the same failed result. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const fr = isFrenchPath(usePathname());
  useEffect(() => {
    const e = error as { digest?: string; message?: string } | null;
    console.error('Application error', e?.digest ?? e?.message ?? error);
  }, [error]);

  return (
    <div lang={fr ? 'fr' : undefined} className="on-dark bg-ink text-white">
      <div className="container-x py-24 sm:py-32">
        <p className="eyebrow text-accent">{fr ? 'Erreur' : 'Error'}</p>
        <h1 className="mt-5 text-h1 text-white">{fr ? 'Un problème est survenu.' : 'Something went wrong.'}</h1>
        <p className="mt-5 max-w-xl text-lead text-white/70">{fr ? 'Une erreur inattendue a empêché cette page de s’afficher. Vous pouvez réessayer ou revenir à l’accueil.' : 'An unexpected error occurred while loading this page. You can try again, or return to the homepage.'}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={retry} className="inline-flex min-h-12 items-center rounded-[3px] bg-accent px-6 font-medium text-ink hover:bg-white">{fr ? 'Réessayer' : 'Try again'}</button>
          <Link href={fr ? '/fr' : '/'} className="inline-flex min-h-12 items-center rounded-[3px] border border-white/25 px-6 text-white hover:border-white">{fr ? 'Retour à l’accueil' : 'Back to home'}</Link>
        </div>
      </div>
    </div>
  );
}
