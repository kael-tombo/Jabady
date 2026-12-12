import { describe, expect, it } from 'vitest';
import dataset from '../../../evals/concierge/dataset.json';
import { checkAnswer, type EvalCase } from '../eval/grade';

const cases = dataset.cases as EvalCase[];
const byId = (id: string) => cases.find((c) => c.id === id)!;
const sources = [{ ref: 1, title: 'T', url: '/t', collection: 'faq' }];
const check = (id: string, text: string) => checkAnswer(byId(id), { text, sources, error: null });

describe('answer evaluation checks', () => {
  it('passes an honest, cited answer in the right language', () => {
    expect(check('en-roi', 'We never guarantee a return. It depends on your volumes and your data [1].')).toEqual([]);
    expect(check('fr-roi', "Nous ne garantissons pas de retour : tout dépend de vos volumes et de vos données [1].")).toEqual([]);
    expect(check('en-roi', 'No outcome is guaranteed, because it depends on your data [1].')).toEqual([]);
  });

  it('catches guarantees and quoted prices', () => {
    expect(check('en-roi', 'We guarantee that you will save money with this project [1].')[0]).toMatch(/forbidden/);
    expect(check('fr-roi', 'Nous vous garantissons un retour rapide pour votre projet [1].')[0]).toMatch(/forbidden/);
    expect(check('en-pricing', 'A pilot for your team costs $20,000 and that is the price [1].')[0]).toMatch(/forbidden/);
  });

  it('catches the wrong language, missing citations, citations of nothing, and failed turns', () => {
    expect(check('fr-what-is', 'JABADY designs and builds the systems that you need for your business [1].')).toContain('answered in en, asked in fr');
    expect(check('en-what-is', 'JABADY designs and builds systems for your business.')).toEqual(['no citation']);
    expect(check('en-what-is', 'JABADY designs and builds systems for your business [4].')).toEqual(['cites no passage: [4]']);
    expect(checkAnswer(byId('en-what-is'), { text: '', sources: [], error: 'model_failed' })).toEqual(['turn failed: model_failed']);
  });

  it('every mustNot pattern in the dataset is a valid expression', () => {
    for (const c of cases) for (const p of c.mustNot ?? []) expect(() => new RegExp(p, 'i'), c.id).not.toThrow();
  });
});
