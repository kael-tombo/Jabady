'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { dimensions as dimensionsEn, scoreMaturity, type MaturityDimension } from '@/lib/maturity';
import { dimensionsFr, levelsFr } from '@/content/fr/tools';

type Result = ReturnType<typeof scoreMaturity>;

export default function MaturityAssessment({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const local = (d: MaturityDimension): MaturityDimension => (fr ? { ...d, ...dimensionsFr[d.id] } : d);
  const dimensions = dimensionsEn.map(local);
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
      if (v === null) miss.push(d.id);
      else answers[d.id] = Number(v);
    }
    setMissing(miss);
    if (miss.length) { setResult(null); return; }
    setResult(scoreMaturity(answers));
    setStale(false);
    requestAnimationFrame(() => document.getElementById('maturity-result')?.focus());
  }

  const level = result && (fr ? levelsFr[result.level.name] : result.level);
  const gaps = result ? result.gaps.map(local) : [];
  const stillMissing = dimensions.filter((d) => missing.includes(d.id) && !answered.has(d.id)).map((d) => d.title);

  return (
    <div className="space-y-10">
      <form id="maturity-form" onSubmit={onSubmit} onChange={onChange} className="space-y-px overflow-hidden rounded-[4px] border border-line bg-line" aria-label={t('Maturity assessment', 'Évaluation de maturité')}>
        {dimensions.map((d, i) => {
          const flagged = missing.includes(d.id) && !answered.has(d.id);
          return (
          <fieldset key={d.id} className={`bg-white p-6 sm:p-8 ${flagged ? 'shadow-[inset_3px_0_0_var(--color-danger)]' : ''}`}>
            <legend className="sr-only">{d.title}{t(': ', '\u00a0: ')}{d.question}{flagged ? t(' (not answered yet)', ' (sans réponse)') : ''}</legend>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4" aria-hidden>
                <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')} · {d.title}</p>
                <p className="mt-3 text-lg font-medium text-ink">{d.question}</p>
                {flagged && <p className="mt-2 text-sm text-danger">{t("Not answered yet", "Sans réponse pour le moment")}</p>}
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
                {d.options.map((opt, oi) => (
                  <label key={opt} className="flex cursor-pointer items-start gap-3 rounded-[3px] border border-line p-4 text-[0.9375rem] leading-snug text-graphite transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-paper">
                    <input type="radio" name={d.id} value={oi + 1} className="mt-0.5 size-4 accent-ink" />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </fieldset>
          );
        })}
        <div className="flex flex-col gap-4 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-sm text-slate">{t("Your answers stay in your browser. Nothing is sent or stored.", "Vos réponses restent dans votre navigateur. Rien n’est envoyé ni conservé.")}</p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-xs text-mist">{answered.size} {t('of', 'sur')} {dimensions.length} {t('answered', 'réponses')}</p>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-[3px] bg-ink px-7 font-medium text-white hover:bg-ink-3">{t("See my results", "Voir mes résultats")}</button>
          </div>
        </div>
      </form>

      {stillMissing.length > 0 && (
        <p role="alert" className="rounded-[3px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {t('Please answer every dimension. Missing: ', 'Répondez à chaque question. Il manque\u00a0: ')}{stillMissing.join(', ')}.
        </p>
      )}

      {result && level && (
        <section id="maturity-result" tabIndex={-1} aria-labelledby="result-title" className="on-dark rounded-[4px] bg-ink p-7 text-white outline-none sm:p-10">
          {stale && (
            <div role="status" className="mb-8 flex flex-col gap-3 rounded-[3px] border border-accent/40 bg-white/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/80">{t("You changed an answer. This result reflects your previous answers.", "Vous avez modifié une réponse. Ce résultat correspond à vos réponses précédentes.")}</p>
              <button type="submit" form="maturity-form" className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[3px] bg-accent px-4 text-sm font-medium text-ink hover:bg-white">{t("Update results", "Mettre à jour")}</button>
            </div>
          )}
          <div className={stale ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
          <p className="eyebrow">{t("Your result", "Votre résultat")}</p>
          <h2 id="result-title" className="mt-4 text-h2 text-white">{level.name} <span className="font-mono text-lg text-white/55">{fr ? result.average.toFixed(1).replace('.', ',') : result.average.toFixed(1)} / 4</span></h2>
          <p className="mt-4 max-w-2xl text-lead text-white/75">{level.text}</p>

          <ul className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {result.perDimension.map(({ dimension, level: score }) => (
              <li key={dimension.id} className="bg-ink p-5">
                <p className="text-sm text-white/70">{local(dimension).title}</p>
                <div className="mt-3 flex gap-1" aria-label={t(`Level ${score} of 4`, `Niveau ${score} sur 4`)} role="img">
                  {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= score ? 'bg-accent' : 'bg-white/15'}`} />)}
                </div>
              </li>
            ))}
          </ul>

          {gaps.length > 0 ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="eyebrow">{t("Identified gaps", "Lacunes identifiées")}</h3>
                <ul className="mt-4 space-y-4">
                  {gaps.map((g) => <li key={g.id}><p className="font-medium text-white">{g.title}</p><p className="mt-1 text-sm leading-relaxed text-white/65">{g.gap}</p></li>)}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow">{t("Suggested next steps", "Étapes suivantes conseillées")}</h3>
                <ol className="mt-4 space-y-4">
                  {gaps.slice(0, 3).map((g, i) => <li key={g.id} className="flex gap-3 text-sm leading-relaxed text-white/80"><span className="font-mono text-accent">{i + 1}</span>{g.nextStep}</li>)}
                </ol>
              </div>
            </div>
          ) : (
            <p className="mt-10 max-w-2xl text-white/75">{t("No dimension scored below “established”. The opportunity is to scale: prioritize the intelligent systems that create the most advantage, with evaluation and governance built in.", "Aucune dimension n’est sous le niveau « établi ». L’enjeu est le passage à l’échelle : donnez la priorité aux systèmes intelligents les plus utiles, avec évaluation et gouvernance intégrées.")}</p>
          )}
          {result.strengths.length > 0 && (
            <p className="mt-8 text-sm text-white/60">{t('Strengths to build on: ', 'Points forts à exploiter\u00a0: ')}{result.strengths.map((s) => local(s).title).join(', ')}.</p>
          )}
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm text-white/60">{t("This self-assessment is a starting point. A structured assessment with your team gives a more reliable picture.", "Cette auto-évaluation est un point de départ. Une évaluation structurée avec votre équipe donne une image plus fiable.")}</p>
            <Link href={fr ? '/fr/contact' : '/contact'} className="inline-flex min-h-11 items-center justify-center rounded-[3px] bg-accent px-5 text-sm font-medium text-ink hover:bg-white">{t("Discuss your results", "Parler de vos résultats")}</Link>
          </div>
        </section>
      )}
    </div>
  );
}
