import { describe, it, expect } from 'vitest';
import { validateContact } from './contact-schema';

const valid = {
  name: '  Ada Lovelace ',
  email: 'ADA@Engine.org',
  company: 'Analytical Engines',
  projectType: 'Data & industrial intelligence',
  challenge: 'We want to predict bearing failures on our conveyor lines.',
  timeline: '3–6 months',
};

describe('validateContact', () => {
  it('normalizes and accepts valid input', () => {
    const r = validateContact(valid);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.name).toBe('Ada Lovelace');
      expect(r.data.email).toBe('ada@engine.org');
      expect(r.data.budget).toBeUndefined();
    }
  });

  it('accepts an optional, known budget range', () => {
    expect(validateContact({ ...valid, budget: 'USD 10k–50k' }).ok).toBe(true);
  });

  it('rejects unknown select values (no arbitrary strings into the CRM)', () => {
    const r = validateContact({ ...valid, projectType: 'x', timeline: 'tomorrow', budget: '1 billion' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['budget', 'projectType', 'timeline']);
  });

  it('requires a meaningful challenge description', () => {
    const r = validateContact({ ...valid, challenge: 'help' });
    expect(r.ok).toBe(false);
  });

  it('rejects invalid emails and non-string values', () => {
    expect(validateContact({ ...valid, email: 'a@b' }).ok).toBe(false);
    expect(validateContact({ ...valid, name: { $ne: 1 } as unknown as string }).ok).toBe(false);
  });
});
