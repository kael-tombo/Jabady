import { testimonials } from '@/content/proof';
import { Section, SectionHeader } from './ui';

/**
 * Client statements. Renders nothing until content/proof.ts has an approved entry,
 * so the section appears on its own the day the first real reference exists.
 */
export default function Testimonials({ index, tone = 'white' }: { index?: string; tone?: 'white' | 'paper' }) {
  if (testimonials.length === 0) return null;
  return (
    <Section tone={tone} labelledBy="testimonials-title">
      <SectionHeader index={index} label="Client voices" id="testimonials-title" title="In our clients’ words." />
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.quote} className={tone === 'white' ? 'bg-white p-7' : 'bg-paper p-7'}>
            <figure>
              <blockquote className="text-lead text-ink">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm text-slate">
                {t.permission === 'named' ? <><strong className="font-medium text-ink">{t.person}</strong>, {t.role}, {t.organization}</> : <>{t.role}, {t.sector}</>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
