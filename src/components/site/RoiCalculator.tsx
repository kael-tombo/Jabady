'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { calculateRoi, validateRoiInputs, type RoiInputs, type RoiResult } from '@/lib/roi';
import { confidenceFr, roiFieldsFr, roiMessageFr } from '@/content/fr/tools';

type FieldDef = { key: keyof RoiInputs; label: string; hint: string; suffix?: string; max?: number; step?: number };

const groups: { title: string; titleFr: string; fields: FieldDef[] }[] = [
  {
    title: 'The process today', titleFr: 'Le processus aujourd’hui',
    fields: [
      { key: 'people', label: 'People involved', hint: 'Employees who perform this process' },
      { key: 'hoursPerOccurrence', label: 'Hours per occurrence', hint: 'Time one person spends each time', step: 0.25 },
      { key: 'occurrencesPerMonth', label: 'Occurrences per month', hint: 'How often each person does it' },
      { key: 'hourlyCost', label: 'Labour cost per hour', hint: 'Fully loaded, in your currency', step: 0.5 },
    ],
  },
  {
    title: 'Automation assumptions', titleFr: 'Hypothèses d’automatisation',
    fields: [
      { key: 'coverageLow', label: 'Coverage, conservative', hint: 'Share of the work automated', suffix: '%', max: 100 },
      { key: 'coverageHigh', label: 'Coverage, expected', hint: 'Share of the work automated', suffix: '%', max: 100 },
      { key: 'implementationCost', label: 'Implementation cost (one-off)', hint: 'Design, build, integration, testing' },
      { key: 'monthlyOperatingCost', label: 'Operating cost per month', hint: 'Hosting, licences, model usage, maintenance' },
      { key: 'monthlySupervisionHours', label: 'Supervision hours per month', hint: 'Exception handling and monitoring', step: 0.5 },
    ],
  },
];

export default function RoiCalculator({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const fmt = (n: number) => Math.round(n).toLocaleString(fr ? 'fr-FR' : 'en-US');
  const months = (m: number | null) =>
    m === null ? t('Not reached', 'Non atteint')
      : m < 1 ? t('Under 1 month', 'Moins d’un mois')
        : t(`${m.toFixed(1)} months`, `${m.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}\u00a0mois`);
  // The model names the input key; show the label the visitor sees instead.
  const message = (m: string) =>
    fr ? roiMessageFr(m) : m.replace(/^\w+(?= must be )/, (key) => groups.flatMap((g) => g.fields).find((f) => f.key === key)?.label ?? key);
  const [result, setResult] = useState<RoiResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const inputs = Object.fromEntries(
      groups.flatMap((g) => g.fields).map((f) => [f.key, fd.get(f.key) === '' ? NaN : Number(fd.get(f.key))]),
    ) as unknown as RoiInputs;
    const errs = validateRoiInputs(inputs);
    setErrors(errs);
    setResult(errs.length ? null : calculateRoi(inputs));
    // The result sits beside the form on desktop (pinned only on tall screens) and
    // below it on phones, so bring it into view. Focus scrolls only when needed.
    if (!errs.length) requestAnimationFrame(() => document.getElementById('roi-result')?.focus());
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <form onSubmit={onSubmit} noValidate className="space-y-10 rounded-[4px] border border-line bg-white p-6 sm:p-9 lg:col-span-6" aria-label={t('ROI inputs', 'Données du calcul')}>
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend className="eyebrow mb-5">{t(g.title, g.titleFr)}</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key}>
                  <label htmlFor={f.key} className="text-sm font-medium text-ink">{fr ? roiFieldsFr[f.key].label : f.label}{f.suffix && ` (${f.suffix})`}</label>
                  <input
                    id={f.key} name={f.key} type="number" inputMode="decimal" min={0} max={f.max} step={f.step ?? 1} required
                    aria-describedby={`${f.key}-hint`}
                    className="mt-2 block w-full rounded-[3px] border border-line-strong bg-white px-3 py-2.5 text-ink focus:border-accent-ink focus:outline-none focus:ring-1 focus:ring-accent-ink"
                  />
                  <p id={`${f.key}-hint`} className="mt-1 text-xs text-mist">{fr ? roiFieldsFr[f.key].hint : f.hint}</p>
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        {errors.length > 0 && (
          <div role="alert" className="rounded-[3px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
            <p className="font-medium">{t("Please check your inputs:", "Vérifiez vos données :")}</p>
            <ul className="mt-1 list-disc pl-5">{errors.map((er) => <li key={er}>{message(er)}</li>)}</ul>
          </div>
        )}
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-[3px] bg-ink px-6 font-medium text-white hover:bg-ink-3 sm:w-auto">
          {t('Calculate estimate', 'Calculer l’estimation')}
        </button>
      </form>

      {/* Sticky so the estimate stays in view while inputs are adjusted — only on
          screens tall enough to show the whole result (about 720px) below the header. */}
      <div className="self-start lg:col-span-6 lg:[@media(min-height:56rem)]:sticky lg:[@media(min-height:56rem)]:top-28" aria-live="polite">
        {!result ? (
          <div className="flex min-h-72 flex-col justify-center rounded-[4px] border border-dashed border-line-strong p-8 text-slate">
            <p className="eyebrow">{t("Your estimate", "Votre estimation")}</p>
            <p className="mt-4 max-w-sm leading-relaxed">{t("Enter your own figures to see an estimate. Nothing is pre-filled, because a result based on our assumptions would not describe your process.", "Saisissez vos propres chiffres pour voir une estimation. Rien n’est prérempli, car un résultat fondé sur nos hypothèses ne décrirait pas votre processus.")}</p>
          </div>
        ) : (
          <div id="roi-result" tabIndex={-1} className="on-dark scroll-mt-24 rounded-[4px] bg-ink p-7 text-white focus:outline-none sm:p-9">
            <p className="eyebrow">{t("Indicative estimate, per year", "Estimation indicative, par an")}</p>
            <dl className="mt-6 grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-ink py-4 pr-4"><dt className="text-sm text-white/60">{t("Current operating cost", "Coût actuel du processus")}</dt><dd className="mt-1 text-2xl font-semibold">{fmt(result.currentAnnualCost)}</dd><dd className="text-xs text-white/50">{fmt(result.annualHours)} {t('hours', 'heures')}</dd></div>
              <div className="bg-ink py-4 pl-4"><dt className="text-sm text-white/60">{t("Gross savings range", "Fourchette d’économies brutes")}</dt><dd className="mt-1 text-2xl font-semibold">{fmt(result.low.grossAnnualSavings)}–{fmt(result.high.grossAnnualSavings)}</dd></div>
            </dl>
            <table className="mt-8 w-full text-left text-sm">
              <caption className="sr-only">{t("Conservative and expected scenarios", "Scénarios prudent et attendu")}</caption>
              <thead><tr className="border-b border-line-dark text-white/55"><th className="py-2 font-normal">{t("Per year", "Par an")}</th><th className="py-2 text-right font-normal">{t("Conservative", "Prudent")}</th><th className="py-2 text-right font-normal">{t("Expected", "Attendu")}</th></tr></thead>
              <tbody className="[&_td]:py-2.5 [&_tr]:border-b [&_tr]:border-line-dark">
                <tr><td className="text-white/70">{t("Gross savings", "Économies brutes")}</td><td className="text-right">{fmt(result.low.grossAnnualSavings)}</td><td className="text-right">{fmt(result.high.grossAnnualSavings)}</td></tr>
                <tr><td className="text-white/70">{t("− Operating cost", "− Coût d’exploitation")}</td><td className="text-right">{fmt(result.low.annualOperatingCost)}</td><td className="text-right">{fmt(result.high.annualOperatingCost)}</td></tr>
                <tr><td className="text-white/70">{t("− Supervision cost", "− Coût de supervision")}</td><td className="text-right">{fmt(result.low.annualSupervisionCost)}</td><td className="text-right">{fmt(result.high.annualSupervisionCost)}</td></tr>
                <tr className="font-semibold"><td>{t("Net annual impact", "Gain net annuel")}</td><td className="text-right">{fmt(result.low.netAnnualImpact)}</td><td className="text-right text-accent">{fmt(result.high.netAnnualImpact)}</td></tr>
                <tr><td className="text-white/70">{t("Payback on implementation", "Délai de retour sur la mise en place")}</td><td className="text-right">{months(result.low.paybackMonths)}</td><td className="text-right">{months(result.high.paybackMonths)}</td></tr>
              </tbody>
            </table>
            <div className="mt-8 border-t border-line-dark pt-6">
              <p className="text-sm"><span className="text-white/60">{t("Confidence in these inputs: ", "Confiance dans ces données : ")}</span><strong className="capitalize">{fr ? confidenceFr[result.confidence] : result.confidence}</strong></p>
              {result.confidenceReasons.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/65">{result.confidenceReasons.map((r) => <li key={r}>{message(r)}</li>)}</ul>
              )}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/55">
              {t('Assumptions: savings = annual labour cost × coverage. Net impact subtracts operating and supervision costs. Payback = implementation cost ÷ monthly net impact. Excludes quality, speed and risk effects, taxes and financing. This is an indicative estimate, not a guarantee.', 'Hypothèses\u00a0: économies = coût annuel du travail × part automatisée. Le gain net déduit les coûts d’exploitation et de supervision. Délai de retour = coût de mise en place ÷ gain net mensuel. Hors effets sur la qualité, la rapidité et les risques, impôts et financement. Estimation indicative, sans garantie.')}
            </p>
            <Link href={fr ? '/fr/contact' : '/contact'} className="mt-6 inline-flex min-h-11 items-center rounded-[3px] bg-accent px-5 text-sm font-medium text-ink hover:bg-white">
              {t('Validate this estimate with us', 'Valider cette estimation avec nous')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
