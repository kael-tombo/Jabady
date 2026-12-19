import { site } from '@/config/site';
import * as en from '@/content/vision';
import { antiGoalsFr, beliefsFr, conditionsFr, horizonsFr, longRangeVisionFr, positioningFr, purposeFr, reachFr, siteFr, visionFr } from '@/content/fr/vision';
import { contactHref } from '@/lib/contact-schema';
import { pathFor } from '@/ecosystem/catalog';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

/** The vision page in English or French. Both languages share this layout so they cannot drift apart. */
export default function VisionView({ fr = false }: { fr?: boolean }) {
  const t = (e: string, f: string) => (fr ? f : e);
  const { purpose, vision, conditions, positioning, beliefs, antiGoals, horizons, reach, longRangeVision } = fr
    ? { purpose: purposeFr, vision: visionFr, conditions: conditionsFr, positioning: positioningFr, beliefs: beliefsFr, antiGoals: antiGoalsFr, horizons: horizonsFr, reach: reachFr, longRangeVision: longRangeVisionFr }
    : en;
  const words = fr ? siteFr : site;
  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={fr ? [{ label: 'Vision', href: '/fr/company/vision' }] : [{ label: 'Company', href: '/company' }, { label: 'Vision & philosophy', href: '/company/vision' }]}
        eyebrow={t('Vision & philosophy', 'Vision et philosophie')}
        title={t('Technology for the conditions most technology ignores.', 'Une technologie pensée pour les conditions que les autres ignorent.')}
        intro={t('Why Jabady exists, what it believes, what it refuses to become and how it intends to grow. Every step has a written condition.', 'Pourquoi Jabady existe, ce en quoi elle croit, ce qu’elle refuse de devenir et comment elle compte grandir. Chaque étape a une condition écrite.')}
      />
      <OnThisPage
        fr={fr}
        items={[
          { id: 'purpose-title', title: t('Purpose, vision, mission', 'Raison d’être, vision, mission') },
          { id: 'conditions-title', title: t('What we design for', 'Ce pour quoi nous concevons') },
          { id: 'positioning-title', title: t('Positioning', 'Positionnement') },
          { id: 'beliefs-title', title: t('What we believe', 'Ce que nous croyons') },
          { id: 'anti-title', title: t('What we will not become', 'Ce que nous ne deviendrons pas') },
          { id: 'horizons-title', title: t('The long-term path', 'Le chemin à long terme') },
          { id: 'reach-title', title: t('Where the vision reaches', 'Où mène la vision') },
        ]}
      />

      <Section tone="paper" bordered={false} labelledBy="purpose-title">
        <SectionHeader index="01" label={t('Purpose, vision, mission', 'Raison d’être, vision, mission')} id="purpose-title" title={t('Why we exist, and where we are going.', 'Pourquoi nous existons, et où nous allons.')} />
        <dl data-reveal className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {[
            { label: t('Purpose', 'Raison d’être'), sub: t('Why we exist', 'Pourquoi nous existons'), text: purpose },
            { label: 'Vision', sub: t('The world we are building toward', 'Le monde que nous voulons construire'), text: vision },
            { label: 'Mission', sub: t('What we do today', 'Ce que nous faisons aujourd’hui'), text: `${words.valueProposition} ${words.narrative}` },
          ].map((b) => (
            <div key={b.label} className="bg-paper p-7 sm:p-8">
              <dt>
                <span className="eyebrow text-accent-ink">{b.label}</span>
                <span className="mt-1 block text-sm text-mist">{b.sub}</span>
              </dt>
              <dd className="mt-5 leading-relaxed text-graphite">{b.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="conditions-title">
        <SectionHeader index="02" label={t('What we design for', 'Ce pour quoi nous concevons')} id="conditions-title" title={t('Four conditions, four commitments.', 'Quatre conditions, quatre engagements.')} intro={t('These conditions are ordinary in Madagascar and common far beyond it. Designing for them first is how we work, not a result we claim.', 'Ces conditions sont ordinaires à Madagascar et courantes bien au-delà. Concevoir d’abord pour elles est notre méthode, pas un résultat que nous revendiquons.')} />
        <dl data-reveal className="border-t border-line-strong">
          {conditions.map((c) => (
            <div key={c.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8">
              <dt className="text-h3 text-ink md:col-span-5">{c.title}</dt>
              <dd className="leading-relaxed text-graphite md:col-span-7">{c.text} <TextLink href={pathFor(c.link.path, fr)}>{c.link.label}</TextLink></dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="ink" labelledBy="positioning-title">
        <SectionHeader dark index="03" label={t('Positioning', 'Positionnement')} id="positioning-title" title={t('What you can hold us to.', 'Ce que vous pouvez exiger de nous.')} />
        <dl data-reveal className="border-t border-line-dark">
          {[
            [t('For', 'Pour'), positioning.forWho],
            [t(site.name + ' is', site.name + ' est'), positioning.whatWeAre],
            [t('Unlike', 'À la différence de'), positioning.unlike],
            [t('Because', 'Parce que'), positioning.because],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-line-dark py-6 md:grid-cols-12 md:gap-8">
              <dt className="font-mono text-xs uppercase tracking-[0.08em] text-accent md:col-span-2 md:pt-1.5">{k}</dt>
              <dd className="text-lead text-white/85 md:col-span-10">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="beliefs-title">
        <SectionHeader index="04" label={t('Philosophy', 'Philosophie')} id="beliefs-title" title={t('What we believe.', 'Ce que nous croyons.')} intro={t('Six beliefs that decide what we build, what we turn down and how we grow.', 'Six convictions qui décident de ce que nous construisons, de ce que nous refusons et de la façon dont nous grandissons.')} />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <div key={b.title} className="bg-white p-7">
              <dt className="flex items-baseline gap-3 font-medium text-ink"><span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')}</span>{b.title}</dt>
              <dd className="mt-3 leading-relaxed text-slate">{b.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="paper" labelledBy="anti-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">05</span> · {t('Anti-goals', 'Nos refus')}</p>
            <h2 id="anti-title" className="mt-5 text-h2">{t('What we will not become.', 'Ce que nous ne deviendrons pas.')}</h2>
            <p className="mt-5 leading-relaxed text-slate">{t('A broad vision needs hard edges. These are the shapes we refuse to grow into, however tempting the revenue.', 'Une vision large a besoin de limites nettes. Voici ce que nous refusons de devenir, même si les revenus sont tentants.')}</p>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <RuleList items={antiGoals.map((a) => <span key={a.title}><strong className="font-medium text-ink">{a.title}.</strong> {a.text}</span>)} />
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="horizons-title">
        <SectionHeader
          index="06" label={t('The long-term path', 'Le chemin à long terme')} id="horizons-title"
          title={t('Five horizons, each with a gate.', 'Cinq horizons, chacun avec une condition.')}
          intro={t('From engineering foundations toward a global technology network rooted in Madagascar. Every horizon beyond the first is an ambition, not a current operating footprint. Progress depends on evidence, talent, partnerships and financing.', 'De l’ingénierie d’aujourd’hui à un réseau technologique mondial ancré à Madagascar. Au-delà du premier, chaque horizon est une ambition, pas une activité actuelle. Avancer dépend des preuves, des talents, des partenariats et des financements.')}
        />
        <ol data-reveal className="border-t border-line-strong">
          {horizons.map((h) => (
            <li key={h.phase} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-mist">{h.phase} · {h.timeframe}</p>
                <h3 className="mt-3 flex flex-wrap items-center gap-3 text-h3">{h.title}{h.current ? <Tag tone="accent">{t('Today', 'Aujourd’hui')}</Tag> : <Tag>Ambition</Tag>}</h3>
              </div>
              <p className="leading-relaxed text-graphite md:col-span-5">{h.text}</p>
              <div className="md:col-span-4">
                <p className="eyebrow">{t('Gate to move on', 'Condition pour avancer')}</p>
                <p className="mt-2 border-l-2 border-accent-ink pl-4 text-[0.9375rem] leading-relaxed text-slate">{h.gate}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ink" labelledBy="2040-title">
        <SectionHeader dark index="07" label={longRangeVision.horizon} id="2040-title" title={t('A technology network rooted in Madagascar.', 'Un réseau technologique ancré à Madagascar.')} intro={longRangeVision.statement} />
        <dl className="grid gap-px border border-line-dark bg-line-dark sm:grid-cols-2">
          {longRangeVision.foundations.map((item) => <div key={item.title} className="bg-ink p-7 sm:p-9"><dt className="text-h3 text-white">{item.title}</dt><dd className="mt-4 max-w-lg leading-relaxed text-white/70">{item.text}</dd></div>)}
        </dl>
        <ul className="mt-9 grid gap-4 text-white/80 md:grid-cols-2">{longRangeVision.principles.map(item => <li key={item} className="border-t border-line-dark pt-4">{item}</li>)}</ul>
      </Section>

      <Section tone="paper" labelledBy="reach-title">
        <SectionHeader
          index="08" label={t('Where the vision reaches', 'Où mène la vision')} id="reach-title"
          title={t('Broad in reach, honest about today.', 'Une vision large, un présent sans exagération.')}
          intro={t('The same engineering applies across sectors. For each domain: what we offer now, and what we intend to build over the long term.', 'La même ingénierie sert plusieurs secteurs. Pour chaque domaine\u00a0: ce que nous proposons maintenant, et ce que nous voulons construire à long terme.')}
          action={<TextLink href={fr ? '/fr/research' : '/frontier'}>{t('Frontier technologies and their status', 'Nos questions de recherche et leur statut')}</TextLink>}
        />
        <div data-reveal className="border-t border-line-strong">
          <div aria-hidden className="hidden grid-cols-12 gap-6 border-b border-line py-3 md:grid">
            <span className="eyebrow col-span-3">{t('Domain', 'Domaine')}</span>
            <span className="eyebrow col-span-4">{t('Offered now', 'Proposé maintenant')}</span>
            <span className="eyebrow col-span-5">{t('Long-term ambition', 'Ambition à long terme')}</span>
          </div>
          <dl>
            {reach.map((r) => (
              <div key={r.domain} className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6">
                <dt className="font-medium text-ink md:col-span-3">{r.domain}</dt>
                <dd className="text-slate md:col-span-4"><span className="eyebrow mr-2 md:hidden">{t('Now', 'Maintenant')}</span>{r.now}</dd>
                <dd className="text-graphite md:col-span-5"><span className="eyebrow mr-2 md:hidden">{t('Later', 'Plus tard')}</span>{r.later}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand
        fr={fr} href={contactHref(undefined, fr)}
        title={t('Which condition is hardest for you?', 'Quelle condition vous freine le plus\u00a0?')}
        text={t('Tell us where technology has let your teams down. We look for clients, design partners and research collaborators who want to solve it properly.', 'Dites-nous où la technologie a laissé tomber vos équipes. Nous cherchons des clients, des partenaires de conception et des chercheurs qui veulent régler le problème pour de bon.')}
        cta={t('Start a conversation', 'Discutons-en')}
      />
    </div>
  );
}
