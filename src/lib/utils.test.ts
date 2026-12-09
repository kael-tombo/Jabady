import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
  it('keeps custom type-scale sizes alongside text colours', () => {
    expect(cn('text-h2', 'text-white')).toBe('text-h2 text-white');
    expect(cn('text-lead', 'text-slate')).toBe('text-lead text-slate');
  });
  it('still resolves real conflicts', () => {
    expect(cn('text-h2', 'text-h3')).toBe('text-h3');
    expect(cn('text-white', 'text-ink')).toBe('text-ink');
  });
});
