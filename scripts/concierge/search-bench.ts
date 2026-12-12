/**
 * Search benchmark on visitors' own words (evals/concierge/plain-language.json). No model answers: it is free to run.
 *   npm run concierge:search-bench [-- --holdout] [-- --lexical]
 *
 * Prints the failing questions of the tuning half only. The holdout half shows totals, never questions, so that it keeps
 * measuring what was not tuned for. --lexical ignores the configured embeddings. Runs the same retrieve() the site uses.
 */
import { existsSync, readFileSync } from 'node:fs';

for (const f of ['.env.local', '.env']) if (existsSync(f)) process.loadEnvFile(f);

interface Case { id: string; split: 'tune' | 'holdout'; lang: 'en' | 'fr'; query: string; expect: string[] | 'none' }

async function main() {
  const { retrieve } = await import('@/concierge/knowledge/retrieve');
  const { db } = await import('@/lib/db');
  const lexical = process.argv.includes('--lexical');
  const { cases } = JSON.parse(readFileSync('evals/concierge/plain-language.json', 'utf8')) as { cases: Case[] };
  const modes = new Set<string>();
  const rows = [];
  for (const c of cases) {
    const r = await retrieve(c.query, lexical ? { vector: null } : {});
    modes.add(r.mode);
    const pages = [...new Set(r.passages.map((p) => p.id.split('#')[0]))];
    const rank = c.expect === 'none' ? -1 : r.passages.findIndex((p) => (c.expect as string[]).includes(p.id.split('#')[0]));
    rows.push({ c, pages, rank });
  }
  await db.$disconnect();

  console.log(`search: ${[...modes].join(' + ')}`);
  for (const split of process.argv.includes('--holdout') ? ['tune', 'holdout'] : ['tune']) {
    for (const lang of ['en', 'fr']) {
      const mine = rows.filter((r) => r.c.split === split && r.c.lang === lang);
      const on = mine.filter((r) => r.c.expect !== 'none');
      const off = mine.filter((r) => r.c.expect === 'none');
      const found = on.filter((r) => r.rank >= 0);
      const mrr = found.reduce((s, r) => s + 1 / (r.rank + 1), 0) / on.length;
      console.log(`${split.padEnd(7)} ${lang}  found ${found.length}/${on.length}  rank score ${mrr.toFixed(2)}  off-topic matched ${off.filter((r) => r.pages.length).length}/${off.length}`);
    }
  }
  console.log('\nTuning failures:');
  for (const { c, pages, rank } of rows) {
    if (c.split === 'tune' && (c.expect === 'none' ? pages.length : rank < 0)) console.log(`  ${c.id}  ${c.query}\n      got ${pages.join(', ') || '(nothing)'}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
