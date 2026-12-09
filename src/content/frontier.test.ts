import { describe, it, expect } from 'vitest';
import { frontierAreas, frontierStatus, getFrontierArea, getFrontierFor } from './frontier';
import { capabilities } from './capabilities';
import { industries } from './industries';
import { faqs } from './company';

describe('frontier areas', () => {
  it('have unique slugs and a known status', () => {
    const slugs = frontierAreas.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of frontierAreas) expect(Object.keys(frontierStatus)).toContain(a.status);
  });

  it('only reference capabilities and industries that exist', () => {
    const caps = new Set(capabilities.map((c) => c.slug));
    const inds = new Set(industries.map((i) => i.id));
    for (const a of frontierAreas) {
      expect(a.buildsOn.length, a.slug).toBeGreaterThan(0);
      for (const c of a.buildsOn) expect(caps, `${a.slug} → ${c}`).toContain(c);
      for (const i of a.industries) expect(inds, `${a.slug} → ${i}`).toContain(i);
    }
  });

  // Content integrity: an "exploring" area is a research direction, so its copy
  // must not read as a service already delivered or as client work.
  it('never describe exploring areas as delivered work', () => {
    const deliveryClaims = /\bwe (deliver|have delivered|built for)\b|\bour clients\b|\bcase stud|\bdeployed for\b|\bproven\b/i;
    for (const a of frontierAreas.filter((x) => x.status === 'exploring')) {
      const text = [a.summary, a.whyItMatters, a.path.now, ...a.focus.flatMap((f) => [f.name, f.detail])].join(' ');
      expect(text, a.slug).not.toMatch(deliveryClaims);
    }
  });

  it('say which delivered capability the existing part comes from when extending', () => {
    for (const a of frontierAreas.filter((x) => x.status === 'extending')) {
      const named = a.buildsOn.map((s) => capabilities.find((c) => c.slug === s)?.title ?? '');
      const pathNow = a.path.now.toLowerCase();
      const mentionsCapability = named.some((t) => pathNow.includes(t.toLowerCase().split(' ')[0]));
      expect(mentionsCapability, `${a.slug}: path.now should name the capability that delivers it today`).toBe(true);
    }
  });

  it('getFrontierArea finds by slug', () => {
    expect(getFrontierArea('quantum-technologies')?.title).toBe('Quantum Technologies');
    expect(getFrontierArea('nope')).toBeUndefined();
  });

  it('getFrontierFor matches capabilities and industries', () => {
    const forIndustrial = getFrontierFor('capability', 'applied-industrial-intelligence').map((a) => a.slug);
    expect(forIndustrial).toContain('robotics-autonomous-systems');
    expect(forIndustrial).not.toContain('quantum-technologies');
    expect(getFrontierFor('industry', 'industrial-infrastructure').length).toBeGreaterThan(0);
    expect(getFrontierFor('industry', 'nope')).toEqual([]);
  });

  it('the company FAQ names every area under its current status', () => {
    const faq = faqs.find((f) => f.link?.href === '/frontier');
    expect(faq).toBeDefined();
    for (const a of frontierAreas) expect(faq!.answer).toContain(a.title);
  });
});
