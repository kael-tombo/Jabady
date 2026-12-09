import type { Metadata } from 'next';
import { site } from '@/config/site';
import { methodology } from '@/content/company';
import PageHero from '@/components/site/PageHero';
import ContactForm from '@/components/site/ContactForm';
import { RuleList } from '@/components/site/ui';
import { parseProjectType } from '@/lib/contact-schema';

export const metadata: Metadata = {
  title: 'Contact — Discuss Your Project',
  description: 'Tell JABADY about your business, technology or industrial challenge. We reply to every qualified inquiry.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  // Links from engagement, solution and careers pages pass ?type= to pre-select the project type.
  const defaultProjectType = parseProjectType((await searchParams).type);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact', href: '/contact' }]}
        eyebrow="Contact"
        title="Let’s discuss your project."
        intro="Describe the challenge in your own words. A few sentences are enough to start a useful conversation."
      />
      <section className="bg-paper py-16 sm:py-24" aria-label="Project inquiry">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 relative"><ContactForm key={defaultProjectType ?? "none"} defaultProjectType={defaultProjectType} /></div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow">What happens next</h2>
            <div className="mt-5">
              <RuleList
                items={[
                  'We review your inquiry and, if useful, ask a few clarifying questions by email.',
                  'A first conversation to understand objectives, systems and constraints. No cost, no obligation.',
                  'If there is a fit, we propose a scoped first step, typically an assessment or a proof of concept.',
                ]}
              />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate">{site.contact.responseCommitment}</p>
            {site.contact.email && (
              <p className="mt-8 text-sm text-slate">
                Prefer email? <a href={`mailto:${site.contact.email}`} className="font-medium text-accent-ink hover:underline">{site.contact.email}</a>
              </p>
            )}
            <div className="mt-10 border-t border-line pt-8">
              <h2 className="eyebrow">How we work</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{methodology.map((m) => m.title).join(' → ')}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
