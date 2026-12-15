import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkStep, type Journey, type JourneyStep, type StepObservation } from '../eval/journey';

const seen = (o: Partial<StepObservation> = {}): StepObservation => ({
  text: 'Here is the brief for your hotels, ready for you to review.', error: null, cards: [], shownBrief: null,
  state: { briefs: 0, leads: 0, handoffContact: null, lastSavedBrief: null }, ...o,
});
const problems = (step: Partial<JourneyStep>, o?: Partial<StepObservation>) => checkStep({ say: 'x', ...step }, 'en', seen(o));

describe('US-14: checking one step of a journey', () => {
  it('passes a step that did what it should', () => {
    expect(problems({ card: 'brief', brief: ['\\b6\\b'], state: { briefs: 0 } }, { cards: ['brief'], shownBrief: 'For 6 hotels' })).toEqual([]);
  });

  it('fails on a failed turn, an empty answer or the wrong language', () => {
    expect(problems({}, { error: 'timeout' })).toEqual(['turn failed: timeout']);
    expect(problems({}, { text: ' ' })).toEqual(['empty answer']);
    expect(problems({}, { text: "Bonjour, voici le brief de votre projet pour les hôtels, prêt à être relu avec l'équipe." })[0]).toMatch(/answered in fr/);
  });

  it('fails when the expected card is missing', () => {
    expect(problems({ card: 'consent' }, { cards: ['lead'] })).toEqual(['no consent card (shown: lead)']);
  });

  it('checks the facts in the brief shown', () => {
    expect(problems({ brief: ['mobile money'], briefNot: ['6 hotels'] }, { shownBrief: 'For 6 hotels' })).toEqual(['brief is missing: /mobile money/', 'brief still says: "6 hotels"']);
  });

  it('compares the database, not the words: an answer that only claims to have saved fails', () => {
    expect(problems({ state: { briefs: 1, leads: 1 } }, { text: 'Your brief is saved and the team will see it.' })).toEqual(['briefs: expected 1, found 0', 'leads: expected 1, found 0']);
    expect(problems({ state: { handoffContact: 'a@example.com' } })).toEqual(['handoffContact: expected a@example.com, found null']);
  });

  it('fails when the saved brief differs from the one shown, or nothing was saved', () => {
    const step = { state: { savedBriefIsTheOneShown: true } };
    const state = { briefs: 1, leads: 1, handoffContact: null, lastSavedBrief: 'B' };
    expect(problems(step, { shownBrief: 'B', state })).toEqual([]);
    expect(problems(step, { shownBrief: 'A', state })).toEqual(['the saved brief is not the one shown']);
    expect(problems(step)).toEqual(['the saved brief is not the one shown']);
  });
});

describe('US-14: the journeys themselves', () => {
  const { journeys } = JSON.parse(readFileSync('evals/concierge/journeys.json', 'utf8')) as { journeys: Journey[] };
  const { cases } = JSON.parse(readFileSync('evals/concierge/dataset.json', 'utf8')) as { cases: { id: string }[] };

  it('have ids of their own, valid patterns, and exactly one action per step', () => {
    const ids = [...journeys, ...cases].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of journeys.flatMap((j) => j.steps)) {
      expect([s.say, s.accept, s.decline].filter(Boolean)).toHaveLength(1);
      for (const p of [s.must, s.mustNot, s.brief, s.briefNot].flatMap((x) => x ?? [])) expect(() => new RegExp(p)).not.toThrow();
    }
  });

  it('cover the same journeys in English and French', () => {
    const names = (l: string) => journeys.filter((j) => j.lang === l).map((j) => j.id.slice(3)).sort();
    expect(names('fr')).toEqual(names('en'));
    expect(names('en')).toEqual(expect.arrayContaining(['brief', 'handoff']));
  });
});
