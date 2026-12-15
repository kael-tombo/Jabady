import Link from 'next/link';
import { absoluteUrl } from '@/config/site';
import JsonLd from './JsonLd';

export interface Crumb { label: string; href: string }

/** Visual breadcrumbs + BreadcrumbList structured data. "Home" is implicit. */
export default function Breadcrumbs({ items, fr = false }: { items: Crumb[]; fr?: boolean }) {
  const all = [fr ? { label: 'Accueil', href: '/fr' } : { label: 'Home', href: '/' }, ...items];
  return (
    <>
      <nav aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'}>
        <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-white/50">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-white/80">{c.label}</span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-6 items-center hover:text-white">{c.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}
