import { ButtonLink, TextLink } from './ui';
import { modeUrl } from '@/components/concierge/ask';

export default function CtaBand({
  title = 'Let’s engineer what comes next.',
  text = 'Tell us about one process, document flow or asset that costs you too much. We will tell you honestly whether a starter offer fits, and which one.',
  cta = 'Start a conversation',
  href = '/contact',
  fr = false,
}: { title?: string; text?: string; cta?: string; href?: string; fr?: boolean }) {
  return (
    <section aria-labelledby="cta-band-title" className="on-dark relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="coat-rows absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]" />
      <div className="container-x relative grid gap-10 py-24 sm:py-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8" data-reveal>
          <h2 id="cta-band-title" className="text-h1 text-white">{title}</h2>
          <p className="mt-6 max-w-xl text-lead text-white/70">{text}</p>
        </div>
        <div className="lg:col-span-4 lg:text-right" data-reveal>
          <ButtonLink href={href} variant="onDark">{cta}</ButtonLink>
          <p className="mt-5"><TextLink dark href={modeUrl(fr, 'solve')}>{fr ? 'Ou réfléchissez-y avec le Concierge IA' : 'Or think it through with the AI Concierge'}</TextLink></p>
        </div>
      </div>
    </section>
  );
}
