import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { archiveDir, searchArchive } from '../knowledge/archive';
import { approvedPassages, passageDigest } from '../knowledge/approved';
import { buildCorpus } from '../knowledge/corpus';
import { formatPassages, retrieve } from '../knowledge/retrieve';
import { relatedPages } from '../agent/citations';

let dir = '';
beforeAll(() => {
  dir = mkdtempSync(path.join(tmpdir(), 'archive-'));
  mkdirSync(path.join(dir, '13-products'));
  writeFileSync(path.join(dir, '13-products/zephyr.md'), '---\nvisibility: founder_only\nprovenance: founder\n---\n# Zephyrine ledger\n\n## Decision\n\nThe zephyrine ledger records every supplier promise before a purchase order is raised.\n');
});
afterAll(() => rmSync(dir, { recursive: true }));
afterEach(() => vi.unstubAllEnvs());
const owner = () => { vi.stubEnv('CONCIERGE_ARCHIVE_DIR', dir); vi.stubEnv('CONCIERGE_BRAIN', 'claude-code'); vi.stubEnv('VERCEL', ''); };

describe('founder archive', () => {
  it('answers the owner on this machine, marked private', async () => {
    owner();
    const { passages } = await retrieve('What is the zephyrine ledger?', { vector: null });
    expect(passages[0]).toMatchObject({ collection: 'archive', title: 'Zephyrine ledger' });
    expect(formatPassages(passages)).toContain('private="true"');
    expect(relatedPages(passages)).toEqual([]);
  });

  it.each([
    ['another brain', { CONCIERGE_BRAIN: 'anthropic' }], ['CENTRAL-BRAIN', { CONCIERGE_BRAIN: 'central-brain' }],
    ['a deployment', { VERCEL: '1' }], ['a production build', { NODE_ENV: 'production' }],
  ])('stays closed with %s', async (_name, env) => {
    owner();
    for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
    expect(archiveDir()).toBeNull();
    expect(searchArchive('zephyrine ledger', 5)).toEqual([]);
    expect(JSON.stringify((await retrieve('zephyrine ledger', { vector: null })).passages)).not.toMatch(/zephyrine/i);
  });

  it('never enters the corpus that is stored and embedded', () => {
    owner();
    expect(JSON.stringify(buildCorpus())).not.toMatch(/zephyrine|archive:/i);
  });
});

describe('approved passages', () => {
  const base = { id: 'x', locale: 'en' as const, title: 'A pilot', text: 'A first pilot starts from a delayed decision.', url: '/offers' };
  const entry = { ...base, digest: passageDigest(base), approvedBy: 'Owner', approvedOn: '2026-12-01', expiresOn: '2027-06-01' };
  it('publishes only the exact approved text, inside its dates', () => {
    expect(approvedPassages([entry], '2026-12-15')).toHaveLength(1);
    expect(approvedPassages([{ ...entry, text: entry.text + ' It is free.' }], '2026-12-15')).toEqual([]);
    expect(approvedPassages([entry], '2027-06-01')).toEqual([]);
    expect(approvedPassages([entry], '2026-11-30')).toEqual([]);
    expect(approvedPassages([{ ...entry, approvedBy: '' }], '2026-12-15')).toEqual([]);
  });
  it('has no invalid entry in the repository', async () => {
    const { default: stored } = await import('../../../knowledge/jabady/approved-passages.json');
    for (const p of stored as unknown as { digest: string }[]) expect(passageDigest(p as never)).toBe(p.digest);
  });
});
