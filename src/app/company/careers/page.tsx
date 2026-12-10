import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { contactHref } from '@/lib/contact-schema';
import { RuleList, Section } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Work on enterprise AI, data and industrial intelligence systems at JABADY.',
  alternates: { canonical: '/company/careers' },
};

const values = [
  'Engineering rigour: we test, measure and document what we build.',
  'Honesty with clients: we say what we know, what we do not know, and what it will take.',
  'Ownership: the people who design a system stay accountable for how it runs.',
  'Learning in public: we share what we learn through Insights and Labs research.',
];

const profiles = [
  'AI and machine-learning engineers who care about evaluation as much as models',
  'Data engineers who build pipelines that others can trust',
  'Software engineers who enjoy integration and production reliability',
  'Engineers with industrial, IoT or edge-computing experience',
  'Robotics, embedded-systems or quantum engineers who want to help build our frontier areas',
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Company', href: '/company' }, { label: 'Careers', href: '/company/careers' }]}
        eyebrow="Careers"
        title="Build intelligent systems that run in the real world."
        intro="JABADY is at an early stage. We grow deliberately, as client work and products justify it."
      />
      <Section tone="paper" bordered={false} labelledBy="openings-title">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <h2 id="openings-title" className="text-h2">Open positions</h2>
            <p className="mt-5 text-lead text-graphite">There are no open positions listed right now.</p>
            <p className="mt-4 leading-relaxed text-slate">We still welcome introductions from engineers whose work matches the profiles below. Write to us with links to work you are proud of.</p>
            <p className="eyebrow mt-10 mb-4">Profiles we value</p>
            <RuleList items={profiles} />
          </div>
          <div data-reveal>
            <h2 className="text-h2">How we work</h2>
            <div className="mt-8"><RuleList items={values} /></div>
          </div>
        </div>
      </Section>
      <CtaBand title="Want to introduce yourself?" text="Tell us what you have built and what you want to build next." cta="Get in touch" href={contactHref('Other')} />
    </>
  );
}
