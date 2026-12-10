import { describe, it, expect } from 'vitest';
import { mainNav, mobileGroupLinks, type NavItem } from './navigation';

describe('mobileGroupLinks', () => {
  it('never lists the same page twice in a group', () => {
    for (const item of mainNav.filter((i) => i.children)) {
      const hrefs = mobileGroupLinks(item).map((l) => l.href);
      expect(new Set(hrefs).size, item.label).toBe(hrefs.length);
    }
  });

  it("always starts with the section's own page", () => {
    for (const item of mainNav.filter((i) => i.children)) {
      expect(mobileGroupLinks(item)[0].href, item.label).toBe(item.href);
    }
  });

  it('reuses an existing link to the section page instead of adding an overview', () => {
    const item: NavItem = {
      label: 'Things', href: '/things',
      children: [{ label: 'One', href: '/things/1' }],
      footer: { label: 'All things', href: '/things' },
    };
    expect(mobileGroupLinks(item).map((l) => l.label)).toEqual(['All things', 'One']);
  });

  it('adds an overview link when no child points to the section page', () => {
    const item: NavItem = { label: 'Things', href: '/things', children: [{ label: 'One', href: '/things/1' }] };
    expect(mobileGroupLinks(item).map((l) => l.label)).toEqual(['Things overview', 'One']);
  });
});
