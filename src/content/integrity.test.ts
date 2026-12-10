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
import { industries } from './industries';
import { offers, offersForIndustry } from './offers';
import { testimonials } from './proof';
import { projectTypes } from '@/lib/contact-schema';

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

  it('every offer is fully specified and points at things that exist', () => {
    const solSlugs = new Set(solutions.map((s) => s.slug));
    const demoSlugs = new Set(demonstrations.map((d) => d.slug));
    const industryIds = new Set(industries.map((i) => i.id));
    expect(new Set(offers.map((o) => o.slug)).size).toBe(offers.length);
    offers.forEach((o) => {
      expect(projectTypes, o.slug).toContain(o.projectType);
      expect(o.exit, `${o.slug} needs an early exit`).toBeTruthy();
      expect(o.includes.length && o.youProvide.length && o.notIncluded.length, o.slug).toBeTruthy();
      if (o.solution) expect(solSlugs.has(o.solution), `${o.slug} → ${o.solution}`).toBe(true);
      if (o.demonstration) expect(demoSlugs.has(o.demonstration), `${o.slug} → ${o.demonstration}`).toBe(true);
      o.industries.forEach((id) => expect(industryIds.has(id), `${o.slug} → ${id}`).toBe(true));
    });
  });

  it('every industry family has at least one offer to start with', () => {
    industries.forEach((i) => expect(offersForIndustry(i.id).length, i.id).toBeGreaterThan(0));
  });

  it('offers promise deliverables, not numbers', () => {
    offers.forEach((o) => expect(`${o.summary} ${o.outcome}`, o.slug).not.toMatch(/\d+\s?%|\d+x\b|guarantee/i));
  });

  it('testimonials carry an attributable source and an approval date', () => {
    testimonials.forEach((t) => {
      expect(t.quote && t.role && t.organization && t.sector, t.quote).toBeTruthy();
      expect(t.approvedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (t.permission === 'named') expect(t.person).toBeTruthy();
    });
  });

  it('has six capability domains and six solutions', () => {
    expect(capabilities).toHaveLength(6);
    expect(solutions).toHaveLength(6);
  });
});
