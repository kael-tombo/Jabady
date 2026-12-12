/**
 * vercel.json: the retention cron points at a real route, daily, and the build command is the migration-aware script.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '..', '..');
const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8')) as { buildCommand: string; crons: { path: string; schedule: string }[] };

describe('vercel.json', () => {
  it('schedules the retention job daily on an existing GET route', () => {
    const cron = vercel.crons.find((c) => c.path === '/api/v1/cron/retention');
    expect(cron?.schedule).toMatch(/^\d{1,2} \d{1,2} \* \* \*$/); // once a day (Hobby plan allows daily)
    const file = join(root, 'src/app', `${cron!.path}/route.ts`);
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, 'utf8')).toMatch(/export const GET/);
  });

  it('builds through the migration-aware script', () => {
    expect(vercel.buildCommand).toBe('node scripts/vercel-build.mjs');
    const script = readFileSync(join(root, 'scripts/vercel-build.mjs'), 'utf8');
    expect(script).toMatch(/VERCEL_ENV/);
    expect(script).toMatch(/env === 'production'/);
    expect(script).toMatch(/prisma', 'migrate', 'deploy'/);
    expect(script.indexOf("'prisma', 'generate'")).toBeGreaterThan(-1); // cached node_modules can hold an older client
    expect(script.indexOf("'prisma', 'generate'")).toBeLessThan(script.indexOf("'run', 'build'"));
    expect(script).not.toMatch(/migrate', 'reset'|db', 'push'|--force-reset|--accept-data-loss/);
  });
});
