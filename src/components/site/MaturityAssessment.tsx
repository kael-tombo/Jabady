'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { dimensions, scoreMaturity } from '@/lib/maturity';

type Result = ReturnType<typeof scoreMaturity>;

export default function MaturityAssessment() {
  const [result, setResult] = useState<Result | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  // Dimension ids answered so far, for the progress count and to clear "missing" marks as they are fixed.
  const [answered, setAnswered] = useState<ReadonlySet<string>>(new Set());
  // True when an answer changed after the result was shown, so the result no longer matches the form.
  const [stale, setStale] = useState(false);

  function onChange(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    if (!name) return;
    if (result) setStale(true);
    if (!answered.has(name)) setAnswered(new Set(answered).add(name));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const answers: Record<string, number> = {};
    const miss: string[] = [];
    for (const d of dimensions) {
      const v = fd.get(d.id);
      if (v === null) miss.push(d.title);
      else answers[d.id] = Number(v);
    }
    setMissing(miss);
    if (miss.length) { setResult(null); return; }
    setResult(scoreMaturity(answers));
    setStale(false);
    requestAnimationFrame(() => document.getElementById('maturity-result')?.focus());
  }

  const stillMissing = dimensions.filter((d) => missing.includes(d.title) && !answered.has(d.id)).map((d) => d.title);

  return (
    <div className="space-y-10">
      <form id="maturity-form" onSubmit={onSubmit} onChange={onChange} className="space-y-px overflow-hidden rounded-[4px] border border-line bg-line" aria-label="Maturity assessment">
        {dimensions.map((d, i) => {
          const flagged = missing.includes(d.title) && !answered.has(d.id);
          return (
          <fieldset key={d.id} className={`bg-white p-6 sm:p-8 ${flagged ? 'shadow-[inset_3px_0_0_var(--color-danger)]' : ''}`}>
            <legend className="sr-only">{d.title}: {d.question}{flagged ? ' (not answered yet)' : ''}</legend>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4" aria-hidden>
                <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')} · {d.title}</p>
                <p className="mt-3 text-lg font-medium text-ink">{d.question}</p>
                {flagged && <p className="mt-2 text-sm text-danger">Not answered yet</p>}
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
                {d.options.map((opt, oi) => (
                  <label key={opt} className="flex cursor-pointer items-start gap-3 rounded-[3px] border border-line p-4 text-[0.9375rem] leading-snug text-graphite transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-paper">
                    <input type="radio" name={d.id} value={oi + 1} className="mt-0.5 size-4 accent-[#0a1628]" />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </fieldset>
          );
        })}
        <div className="flex flex-col gap-4 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-sm text-slate">Your answers stay in your browser. Nothing is sent or stored.</p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-xs text-mist">{answered.size} of {dimensions.length} answered</p>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-[3px] bg-ink px-7 font-medium text-white hover:bg-ink-3">See my results</button>
          </div>
        </div>
      </form>

      {stillMissing.length > 0 && (
        <p role="alert" className="rounded-[3px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          Please answer every dimension. Missing: {stillMissing.join(', ')}.
        </p>
      )}

      {result && (
        <section id="maturity-result" tabIndex={-1} aria-labelledby="result-title" className="on-dark rounded-[4px] bg-ink p-7 text-white outline-none sm:p-10">
          {stale && (
            <div role="status" className="mb-8 flex flex-col gap-3 rounded-[3px] border border-accent/40 bg-white/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/80">You changed an answer. This result reflects your previous answers.</p>
              <button type="submit" form="maturity-form" className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[3px] bg-accent px-4 text-sm font-medium text-ink hover:bg-white">Update results</button>
            </div>
          )}
          <div className={stale ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
          <p className="eyebrow">Your result</p>
          <h2 id="result-title" className="mt-4 text-h2 text-white">{result.level.name} <span className="font-mono text-lg text-white/55">{result.average.toFixed(1)} / 4</span></h2>
          <p className="mt-4 max-w-2xl text-lead text-white/75">{result.level.text}</p>

          <ul className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {result.perDimension.map(({ dimension, level }) => (
              <li key={dimension.id} className="bg-ink p-5">
                <p className="text-sm text-white/70">{dimension.title}</p>
                <div className="mt-3 flex gap-1" aria-label={`Level ${level} of 4`} role="img">
                  {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= level ? 'bg-accent' : 'bg-white/15'}`} />)}
                </div>
              </li>
            ))}
          </ul>

          {result.gaps.length > 0 ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="eyebrow">Identified gaps</h3>
                <ul className="mt-4 space-y-4">
                  {result.gaps.map((g) => <li key={g.id}><p className="font-medium text-white">{g.title}</p><p className="mt-1 text-sm leading-relaxed text-white/65">{g.gap}</p></li>)}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow">Suggested next steps</h3>
                <ol className="mt-4 space-y-4">
                  {result.gaps.slice(0, 3).map((g, i) => <li key={g.id} className="flex gap-3 text-sm leading-relaxed text-white/80"><span className="font-mono text-accent">{i + 1}</span>{g.nextStep}</li>)}
                </ol>
              </div>
            </div>
          ) : (
            <p className="mt-10 max-w-2xl text-white/75">No dimension scored below “established”. The opportunity is to scale: prioritize the intelligent systems that create the most advantage, with evaluation and governance built in.</p>
          )}
          {result.strengths.length > 0 && (
            <p className="mt-8 text-sm text-white/60">Strengths to build on: {result.strengths.map((s) => s.title).join(', ')}.</p>
          )}
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm text-white/60">This self-assessment is a starting point. A structured assessment with your team gives a more reliable picture.</p>
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-[3px] bg-accent px-5 text-sm font-medium text-ink hover:bg-white">Discuss your results</Link>
          </div>
        </section>
      )}
    </div>
  );
}
