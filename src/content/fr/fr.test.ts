import { describe, expect, it } from 'vitest';
import { designPartner, offers } from '../offers';
import { calculateRoi, validateRoiInputs, type RoiInputs } from '@/lib/roi';
import { dimensions, levels } from '@/lib/maturity';
import { designPartnerFr, industryTitlesFr, linkedTitlesFr, offersFr } from './offers';
import { budgetRanges, projectTypes, timelines, validateContact } from '@/lib/contact-schema';
import { readFileSync } from 'node:fs';
import { budgetRangesFr, hasContactMessageFr, projectTypesFr, timelinesFr } from './contact';
import { dimensionsFr, levelsFr, roiMessageFr } from './tools';

const digits = (s: string) => s.match(/\d+/g) ?? [];

describe('French offers promise the same thing as the English ones', () => {
  it.each(offers.map((o, i) => [o.slug, o, offersFr[i]] as const))('%s', (_slug, en, fr) => {
    for (const k of ['includes', 'youProvide', 'notIncluded'] as const) expect(fr[k]).toHaveLength(en[k].length);
    expect(digits(fr.duration)).toEqual(digits(en.duration));
    expect(digits(fr.exit)).toEqual(digits(en.exit));
    for (const k of ['title', 'summary', 'forWho', 'outcome', 'exit'] as const) expect(fr[k]).not.toBe(en[k]);
    expect(fr.projectType).toBe(en.projectType);
    en.industries.forEach((id) => expect(industryTitlesFr[id], id).toBeTruthy());
    [en.solution, en.demonstration].forEach((s) => s && expect(linkedTitlesFr[s], s).toBeTruthy());
  });
  it('keeps every design partner term', () => expect(designPartnerFr.terms).toHaveLength(designPartner.terms.length));
});

describe('French tools', () => {
  it('translates every maturity dimension, option and level', () => {
    for (const d of dimensions) expect(dimensionsFr[d.id]?.options, d.id).toHaveLength(d.options.length);
    for (const l of levels) expect(levelsFr[l.name], l.name).toBeTruthy();
  });
  it('translates every message the ROI model can return', () => {
    const base: RoiInputs = { people: 0, hoursPerOccurrence: 0, occurrencesPerMonth: 0, hourlyCost: 0, coverageLow: 0, coverageHigh: 0, implementationCost: 0, monthlyOperatingCost: 0, monthlySupervisionHours: 0 };
    const invalid = Object.fromEntries(Object.keys(base).map((k) => [k, NaN])) as unknown as RoiInputs;
    const messages = [
      ...validateRoiInputs(invalid),
      ...validateRoiInputs({ ...base, coverageLow: 90 }),
      ...calculateRoi({ ...base, coverageHigh: 100 }).confidenceReasons,
    ];
    expect(new Set(messages).size).toBe(16);
    for (const m of messages) expect(roiMessageFr(m), m).not.toBe(m);
  });
});

describe('French contact form', () => {
  it('labels every option', () => {
    for (const p of projectTypes) expect(projectTypesFr[p], p).toBeTruthy();
    for (const t of timelines) expect(timelinesFr[t], t).toBeTruthy();
    for (const b of budgetRanges) expect(budgetRangesFr[b], b).toBeTruthy();
  });
  it('translates every message from the schema and the API', () => {
    const long = 'x'.repeat(6000);
    const results = [
      validateContact({ budget: 'nope' }),
      validateContact({ name: long, email: 'bad', company: long, challenge: long }),
    ];
    const found = results.flatMap((r) => (r.ok ? [] : Object.values(r.errors)));
    const api = readFileSync('src/app/api/contact/route.ts', 'utf8');
    // "Invalid request body." cannot come from the form; it falls back to the general error.
    found.push(...[...api.matchAll(/error: '([^']+)'/g)].map((m) => m[1]).filter((m) => m !== 'Invalid request body.'));
    expect(new Set(found).size).toBe(15);
    for (const m of found) expect(hasContactMessageFr(m), m).toBe(true);
  });
});
