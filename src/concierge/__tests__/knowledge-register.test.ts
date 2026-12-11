import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import register from '../../../knowledge/jabady/company.json';
import schema from '../../../knowledge/jabady/schema/company.schema.json';

/**
 * The company facts register (knowledge/jabady/company.json) must stay honest:
 * UNKNOWN facts carry no value, every other fact names a source, and every
 * repository path it cites exists.
 */
const statuses = schema.$defs.fact.properties.status.enum as string[];
const facts = Object.entries(register.facts) as [string, { value: unknown; status: string; sources: string[] }][];
const root = path.resolve(__dirname, '../../..');

describe('company facts register', () => {
  it('uses the schema version and has facts', () => {
    expect(register.schemaVersion).toBe(schema.properties.schemaVersion.const);
    expect(facts.length).toBeGreaterThan(10);
  });

  it.each(facts)('%s follows the evidence rules', (_name, fact) => {
    expect(statuses).toContain(fact.status);
    if (fact.status === 'UNKNOWN') expect(fact.value).toBeNull();
    else expect(fact.sources.length).toBeGreaterThan(0);
  });

  it('cites only repository paths that exist', () => {
    const paths = facts.flatMap(([, f]) => f.sources).filter((s) => s.startsWith('src/')).map((s) => s.split(/[#\s]/)[0]);
    for (const p of paths) expect(existsSync(path.join(root, p)), p).toBe(true);
  });
});
