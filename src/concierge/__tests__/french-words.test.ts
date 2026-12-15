import { describe, expect, it } from 'vitest';
import { retrieve } from '../knowledge/retrieve';

/** US-11: everyday French words find the English page that answers them, without embeddings. */
describe('US-11: everyday French words', () => {
  it.each([
    ['Les validations trainent et les dossiers passent de bureau en bureau', 'solution:enterprise-workflow-intelligence'],
    ["Vous faites payer au forfait ou par abonnement ?", 'engagements:models'],
    ['Nos machines sont souvent en arret, on voudrait anticiper', 'insight:predictive-maintenance-data-readiness'],
  ])('%s', async (query, page) => {
    const found = (await retrieve(query, { vector: null })).passages.map((p) => p.id.split('#')[0]);
    expect(found, found.join(', ')).toContain(page);
  });

  it('does not take the weather for a duration', async () => {
    expect((await retrieve('Quel temps fait-il chez vous ?', { vector: null })).passages).toEqual([]);
  });
});
