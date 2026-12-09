/**
 * Content-integrity guard. Fails if previously identified fabricated claims
 * (placeholder phone numbers, invented offices, fictional people, invented
 * client metrics and partnerships) reappear anywhere in the source tree.
 * See docs/CONTENT-INTEGRITY.md before changing this list.
 */
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { capabilities } from './capabilities';
import { solutions } from './solutions';
import { demonstrations, products } from './labs';
import { challenges } from './company';

const ROOT = join(__dirname, '..');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(name) && !name.endsWith('.test.ts') ? [p] : [];
  });
}

const banned: [RegExp, string][] = [
  [/nairobi|kenya/i, 'unconfirmed office location'],
  [/\+254|700\s?000\s?000/, 'placeholder phone number'],
  [/ahmed jabady|sarah ochieng|james mwangi|fatima hassan|david kimani|grace wanjiku/i, 'fictional team member'],
  [/sarah mitchell|techscale|medicare plus|propertyhub|shopwave|swiftmove/i, 'fictional client / testimonial'],
  [/solutions partner|certified partner|premier partner/i, 'unverified partnership'],
  [/businesses served|automations deployed|client retention|projects delivered/i, 'unverified company metric'],
  [/40-70%|3-5x|\$187,000|\$28,400/, 'unsupported performance claim'],
  [/jabady\.com/i, 'unconfirmed domain'],
];

describe('content integrity', () => {
  const sources = files(ROOT);

  it.each(banned)('source contains no %s', (pattern, reason) => {
    const hits = sources.filter((f) => pattern.test(readFileSync(f, 'utf8'))).map((f) => relative(ROOT, f));
    expect(hits, `Found ${reason} in: ${hits.join(', ')}`).toEqual([]);
  });

  it('every demonstration declares its nature', () => {
    demonstrations.forEach((d) => expect(d.kind).toBeTruthy());
  });

  it('products, when listed, carry an explicit status', () => {
    products.forEach((p) => expect(['available', 'active-development', 'research', 'roadmap']).toContain(p.status));
  });

  it('cross-references resolve', () => {
    const capSlugs = new Set(capabilities.map((c) => c.slug));
    const solSlugs = new Set(solutions.map((s) => s.slug));
    capabilities.forEach((c) => c.relatedSolutions.forEach((s) => expect(solSlugs.has(s), `${c.slug} → ${s}`).toBe(true)));
    solutions.forEach((s) => s.capabilities.forEach((c) => expect(capSlugs.has(c), `${s.slug} → ${c}`).toBe(true)));
    challenges.forEach((c) => expect(capSlugs.has(c.capability)).toBe(true));
  });

  it('has six capability domains and six solutions', () => {
    expect(capabilities).toHaveLength(6);
    expect(solutions).toHaveLength(6);
  });
});
