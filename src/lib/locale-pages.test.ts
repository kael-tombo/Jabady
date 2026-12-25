import { expect, it } from 'vitest';
import { capabilities } from '@/content/capabilities';
import { bilingualPages } from './locale-pages';

it('lists every capability page as bilingual', () => {
  expect(bilingualPages.filter((p) => p.startsWith('/capabilities/'))).toEqual(capabilities.map((c) => `/capabilities/${c.slug}`));
});
