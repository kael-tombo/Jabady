import Link from 'next/link';
import type { Article } from '@/content/types';

/** Insights articles linked from a capability or solution page. Renders nothing when there are none. */
export default function RelatedReading({ articles, className, fr = false }: { articles: Article[]; className?: string; fr?: boolean }) {
  if (articles.length === 0) return null;
  return (
    <div className={className}>
      <p className="eyebrow">{fr ? 'À lire aussi (EN)' : 'Related reading'}</p>
      <ul className="mt-4 border-t border-line">
        {articles.map((a) => (
          <li key={a.slug} className="border-b border-line py-4">
            <Link href={`/insights/${a.slug}`} className="group block">
              <span lang={fr ? 'en' : undefined} className="font-medium text-ink group-hover:text-accent-ink">{a.title}</span>
              <span className="mt-1 block font-mono text-xs text-mist">{fr ? `${a.readingMinutes} min de lecture` : `${a.category} · ${a.readingMinutes} min read`}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
