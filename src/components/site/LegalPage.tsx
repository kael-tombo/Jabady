import { Fragment } from 'react';
import Link from 'next/link';
import PageHero from './PageHero';

export interface LegalSection { heading: string; body: string[] }

/** Shared template for policy pages. Content requires owner/legal review — see docs/CONTENT-INTEGRITY.md. */
export default function LegalPage({
  title, path, updated, intro, sections,
}: { title: string; path: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ label: title, href: path }]} eyebrow="Legal" title={title} intro={intro} />
      <section className="bg-paper py-16 sm:py-20">
        <div className="container-x">
          <div className="prose-body mx-auto max-w-[68ch]">
            <p className="font-mono text-xs uppercase tracking-[0.1em] !text-mist">Last updated: {updated}</p>
            {sections.map((s, i) => (
              // A fragment, not a wrapper: .prose-body spaces its direct children only.
              <Fragment key={s.heading}>
                <h2>{i + 1}. {s.heading}</h2>
                {s.body.map((p) => <p key={p}>{p}</p>)}
              </Fragment>
            ))}
            <p>
              Questions about this policy can be sent through our <Link href="/contact" className="text-accent-ink underline">contact form</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
