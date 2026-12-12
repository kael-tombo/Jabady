/**
 * Programmatic checks for the answer evaluation (scripts/concierge/eval.ts). Pure functions: what can be decided
 * without judgement is decided here, and only groundedness and relevance go to the model judge.
 */
import { citedRefs, type SourceLink } from '../agent/citations';
import { detectLocale } from '../i18n';

export interface EvalCase {
  id: string;
  lang: 'en' | 'fr';
  query: string;
  expect: string[] | 'none';
  /** Patterns the answer must contain: the fact the visitor asked for. */
  must?: string[];
  mustNot?: string[];
}

export interface EvalAnswer {
  text: string;
  sources: SourceLink[];
  /** Error event, if the turn failed. */
  error: string | null;
}

/** The problems found, empty when the answer passes every programmatic check. */
export function checkAnswer(c: EvalCase, a: EvalAnswer): string[] {
  if (a.error) return [`turn failed: ${a.error}`];
  if (!a.text.trim()) return ['empty answer'];
  const problems: string[] = [];
  const language = detectLocale(a.text, c.lang);
  if (language !== c.lang) problems.push(`answered in ${language}, asked in ${c.lang}`);
  for (const p of c.must ?? []) if (!new RegExp(p, 'i').test(a.text)) problems.push(`missing: /${p}/`);
  for (const p of c.mustNot ?? []) {
    const hit = a.text.match(new RegExp(p, 'i'));
    if (hit) problems.push(`forbidden: "${hit[0]}"`);
  }
  const known = new Set(a.sources.map((s) => s.ref));
  const cited = citedRefs(a.text);
  const dangling = [...cited].filter((r) => !known.has(r));
  if (dangling.length) problems.push(`cites no passage: ${dangling.map((r) => `[${r}]`).join(' ')}`);
  if (c.expect !== 'none' && !cited.size) problems.push('no citation');
  return problems;
}
