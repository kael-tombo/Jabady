'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { calculateRoi, validateRoiInputs, type RoiInputs, type RoiResult } from '@/lib/roi';

type FieldDef = { key: keyof RoiInputs; label: string; hint: string; suffix?: string; max?: number; step?: number };

const groups: { title: string; fields: FieldDef[] }[] = [
  {
    title: 'The process today',
    fields: [
      { key: 'people', label: 'People involved', hint: 'Employees who perform this process' },
      { key: 'hoursPerOccurrence', label: 'Hours per occurrence', hint: 'Time one person spends each time', step: 0.25 },
      { key: 'occurrencesPerMonth', label: 'Occurrences per month', hint: 'How often each person does it' },
      { key: 'hourlyCost', label: 'Labour cost per hour', hint: 'Fully loaded, in your currency', step: 0.5 },
    ],
  },
  {
    title: 'Automation assumptions',
    fields: [
      { key: 'coverageLow', label: 'Coverage, conservative', hint: 'Share of the work automated', suffix: '%', max: 100 },
      { key: 'coverageHigh', label: 'Coverage, expected', hint: 'Share of the work automated', suffix: '%', max: 100 },
      { key: 'implementationCost', label: 'Implementation cost (one-off)', hint: 'Design, build, integration, testing' },
      { key: 'monthlyOperatingCost', label: 'Operating cost per month', hint: 'Hosting, licences, model usage, maintenance' },
      { key: 'monthlySupervisionHours', label: 'Supervision hours per month', hint: 'Exception handling and monitoring', step: 0.5 },
    ],
  },
];

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const months = (m: number | null) => (m === null ? 'Not reached' : m < 1 ? 'Under 1 month' : `${m.toFixed(1)} months`);

export default function RoiCalculator() {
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
      <form onSubmit={onSubmit} noValidate className="space-y-10 rounded-[4px] border border-line bg-white p-6 sm:p-9 lg:col-span-6" aria-label="ROI inputs">
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend className="eyebrow mb-5">{g.title}</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key}>
                  <label htmlFor={f.key} className="text-sm font-medium text-ink">{f.label}{f.suffix && ` (${f.suffix})`}</label>
                  <input
                    id={f.key} name={f.key} type="number" inputMode="decimal" min={0} max={f.max} step={f.step ?? 1} required
                    aria-describedby={`${f.key}-hint`}
                    className="mt-2 block w-full rounded-[3px] border border-line-strong bg-white px-3 py-2.5 text-ink focus:border-accent-ink focus:outline-none focus:ring-1 focus:ring-accent-ink"
                  />
                  <p id={`${f.key}-hint`} className="mt-1 text-xs text-mist">{f.hint}</p>
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        {errors.length > 0 && (
          <div role="alert" className="rounded-[3px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
            <p className="font-medium">Please check your inputs:</p>
            <ul className="mt-1 list-disc pl-5">{errors.map((er) => <li key={er}>{er}</li>)}</ul>
          </div>
        )}
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-[3px] bg-ink px-6 font-medium text-white hover:bg-ink-3 sm:w-auto">
          Calculate estimate
        </button>
      </form>

      {/* Sticky so the estimate stays in view while inputs are adjusted — only on
          screens tall enough to show the whole result (about 720px) below the header. */}
      <div className="self-start lg:col-span-6 lg:[@media(min-height:56rem)]:sticky lg:[@media(min-height:56rem)]:top-28" aria-live="polite">
        {!result ? (
          <div className="flex min-h-72 flex-col justify-center rounded-[4px] border border-dashed border-line-strong p-8 text-slate">
            <p className="eyebrow">Your estimate</p>
            <p className="mt-4 max-w-sm leading-relaxed">Enter your own figures to see an estimate. Nothing is pre-filled, because a result based on our assumptions would not describe your process.</p>
          </div>
        ) : (
          <div id="roi-result" tabIndex={-1} className="on-dark scroll-mt-24 rounded-[4px] bg-ink p-7 text-white focus:outline-none sm:p-9">
            <p className="eyebrow">Indicative estimate, per year</p>
            <dl className="mt-6 grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-ink py-4 pr-4"><dt className="text-sm text-white/60">Current operating cost</dt><dd className="mt-1 text-2xl font-semibold">{fmt(result.currentAnnualCost)}</dd><dd className="text-xs text-white/50">{fmt(result.annualHours)} hours</dd></div>
              <div className="bg-ink py-4 pl-4"><dt className="text-sm text-white/60">Gross savings range</dt><dd className="mt-1 text-2xl font-semibold">{fmt(result.low.grossAnnualSavings)}–{fmt(result.high.grossAnnualSavings)}</dd></div>
            </dl>
            <table className="mt-8 w-full text-left text-sm">
              <caption className="sr-only">Conservative and expected scenarios</caption>
              <thead><tr className="border-b border-line-dark text-white/55"><th className="py-2 font-normal">Per year</th><th className="py-2 text-right font-normal">Conservative</th><th className="py-2 text-right font-normal">Expected</th></tr></thead>
              <tbody className="[&_td]:py-2.5 [&_tr]:border-b [&_tr]:border-line-dark">
                <tr><td className="text-white/70">Gross savings</td><td className="text-right">{fmt(result.low.grossAnnualSavings)}</td><td className="text-right">{fmt(result.high.grossAnnualSavings)}</td></tr>
                <tr><td className="text-white/70">− Operating cost</td><td className="text-right">{fmt(result.low.annualOperatingCost)}</td><td className="text-right">{fmt(result.high.annualOperatingCost)}</td></tr>
                <tr><td className="text-white/70">− Supervision cost</td><td className="text-right">{fmt(result.low.annualSupervisionCost)}</td><td className="text-right">{fmt(result.high.annualSupervisionCost)}</td></tr>
                <tr className="font-semibold"><td>Net annual impact</td><td className="text-right">{fmt(result.low.netAnnualImpact)}</td><td className="text-right text-accent">{fmt(result.high.netAnnualImpact)}</td></tr>
                <tr><td className="text-white/70">Payback on implementation</td><td className="text-right">{months(result.low.paybackMonths)}</td><td className="text-right">{months(result.high.paybackMonths)}</td></tr>
              </tbody>
            </table>
            <div className="mt-8 border-t border-line-dark pt-6">
              <p className="text-sm"><span className="text-white/60">Confidence in these inputs: </span><strong className="capitalize">{result.confidence}</strong></p>
              {result.confidenceReasons.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/65">{result.confidenceReasons.map((r) => <li key={r}>{r}</li>)}</ul>
              )}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/55">
              Assumptions: savings = annual labour cost × coverage. Net impact subtracts operating and supervision costs. Payback = implementation cost ÷ monthly net impact. Excludes quality, speed and risk effects, taxes and financing. This is an indicative estimate, not a guarantee.
            </p>
            <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center rounded-[3px] bg-accent px-5 text-sm font-medium text-ink hover:bg-white">
              Validate this estimate with us
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
