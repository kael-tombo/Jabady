import { describe, expect, it } from 'vitest';
import { designPartner, offers } from '../offers';
import { calculateRoi, validateRoiInputs, type RoiInputs } from '@/lib/roi';
import { dimensions, levels } from '@/lib/maturity';
import { designPartnerFr, industryTitlesFr, linkedTitlesFr, offersFr } from './offers';
import { budgetRanges, projectTypes, timelines, validateContact } from '@/lib/contact-schema';
import { readFileSync } from 'node:fs';
import { budgetRangesFr, hasContactMessageFr, projectTypesFr, timelinesFr } from './contact';
import * as en from '../vision';
import * as fr from './vision';
import { site } from '@/config/site';
import { solutions } from '../solutions';
import { engagements } from '../engagements';
import { engagementModels } from '../engagements';
import { capabilities, capabilityMetaDescription } from '../capabilities';
import { frontierAreas } from '../frontier';
import { capabilitiesFr } from './capabilities';
import { engagementModelsFr, engagementsFr } from './engagements';
import { frontierLinksFr } from './frontier';
import { solutionsFr } from './solutions';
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

describe('French vision and positioning claim the same thing as the English ones', () => {
  const pairs = [
    [en.conditions, fr.conditionsFr], [en.beliefs, fr.beliefsFr], [en.antiGoals, fr.antiGoalsFr], [en.horizons, fr.horizonsFr], [en.reach, fr.reachFr],
    [en.longRangeVision.foundations, fr.longRangeVisionFr.foundations],
  ] as const;
  it('translates every entry, and keeps the figures', () => {
    for (const [english, french] of pairs) {
      expect(french).toHaveLength(english.length);
      english.forEach((e, i) => {
        const strings = (x: object) => Object.entries(x).filter(([k, v]) => typeof v === 'string' && k !== 'phase').map(([, v]) => v as string);
        const [a, b] = [strings(e), strings(french[i])];
        expect(b).toHaveLength(a.length);
        b.forEach((text, j) => { expect(text).toBeTruthy(); if (a[j].includes(' ')) expect(text).not.toBe(a[j]); expect(digits(text)).toEqual(digits(a[j])); });
      });
    }
    expect(fr.longRangeVisionFr.principles).toHaveLength(en.longRangeVision.principles.length);
  });
  it('marks the same horizon as today', () => expect(fr.horizonsFr.map((h) => h.current)).toEqual(en.horizons.map((h) => h.current)));
  it('describes the company in one search result, in both languages', () => {
    for (const d of [site.description, fr.siteFr.description]) expect(d.length, d).toBeLessThanOrEqual(165);
  });
});

describe('French solutions promise the same thing as the English ones', () => {
  it.each(solutions.map((s, i) => [s.slug, s, solutionsFr[i]] as const))('%s', (_slug, en, fr) => {
    for (const k of ['impact', 'architecture', 'components', 'implementation', 'outcomes'] as const) expect(fr[k], k).toHaveLength(en[k].length);
    for (const k of ['title', 'summary', 'problem', 'approach'] as const) expect(fr[k], k).not.toBe(en[k]);
    en.architecture.forEach((a, i) => expect(fr.architecture[i].detail).not.toBe(a.detail));
    en.implementation.forEach((p, i) => expect(fr.implementation[i].detail).not.toBe(p.detail));
    expect(digits(JSON.stringify(fr))).toEqual(digits(JSON.stringify(en)));
    expect(fr.summary.length).toBeLessThanOrEqual(160);
  });
});

describe('French capabilities promise the same thing as the English ones', () => {
  it.each(capabilities.map((c, i) => [c.slug, c, capabilitiesFr[i]] as const))('%s', (_slug, en, fr) => {
    for (const k of ['disciplines', 'problems', 'deliverables', 'stack'] as const) expect(fr[k], k).toHaveLength(en[k].length);
    for (const k of ['title', 'summary', 'description'] as const) expect(fr[k], k).not.toBe(en[k]);
    en.disciplines.forEach((d, i) => expect(fr.disciplines[i].detail).not.toBe(d.detail));
    en.problems.forEach((p, i) => expect(fr.problems[i]).not.toBe(p));
    expect(digits(JSON.stringify(fr))).toEqual(digits(JSON.stringify(en)));
    expect(capabilityMetaDescription(fr).length).toBeLessThanOrEqual(160);
  });
  it('labels every frontier link', () => frontierAreas.forEach((a) => expect(frontierLinksFr[a.slug], a.slug).toBeTruthy()));
});

describe('French engagements promise the same thing as the English ones', () => {
  it.each(engagements.map((e, i) => [e.slug, e, engagementsFr[i]] as const))('%s', (_slug, en, fr) => {
    for (const k of ['deliverables', 'boundaries', 'stages'] as const) expect(fr[k], k).toHaveLength(en[k].length);
    for (const k of ['title', 'audience', 'problem'] as const) expect(fr[k], k).not.toBe(en[k]);
    en.boundaries.forEach((b, i) => expect(fr.boundaries[i]).not.toBe(b));
    expect(digits(JSON.stringify(fr))).toEqual(digits(JSON.stringify(en)));
  });
  it('describes every model', () => {
    expect(engagementModelsFr).toHaveLength(engagementModels.length);
    engagementModelsFr.forEach((m, i) => expect(m.text).not.toBe(engagementModels[i].text));
  });
});
