/**
 * Approve archive passages for the public chat. Approving puts the text in this public repository.
 *   npm run concierge:approve                                    list the candidate passages
 *   npm run concierge:approve -- <name>                          read one, in both languages
 *   npm run concierge:approve -- <name> --by "Your name" --url /products [--days 180]
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { approvedPassage, passageDigest, type ApprovedPassage } from '../../src/concierge/knowledge/approved';

const { values, positionals: [name] } = parseArgs({ allowPositionals: true, options: { by: { type: 'string' }, url: { type: 'string' }, days: { type: 'string', default: '180' } } });
const fail = (message: string): never => { console.error(message); process.exit(1); };
const archive = process.env.CONCIERGE_ARCHIVE_DIR || fail('Set CONCIERGE_ARCHIVE_DIR in .env.local to the folder of the founder archive.');
const folder = path.join(archive, '22-concierge-knowledge/editorial');
const store = 'knowledge/jabady/approved-passages.json';
const stored = JSON.parse(readFileSync(store, 'utf8')) as ApprovedPassage[];

function candidate(slug: string) {
  const raw = readFileSync(path.join(folder, `${slug}.md`), 'utf8').replace(/\r\n/g, '\n');
  return (['en', 'fr'] as const).map((locale) => {
    const m = new RegExp(`^## ${locale.toUpperCase()} · (.+)\\n+([\\s\\S]+?)(?=\\n## )`, 'm').exec(raw) ?? fail(`${slug}: no ${locale} passage`);
    return { locale, title: m[1].trim(), text: m[2].trim() };
  });
}

const slugs = readdirSync(folder).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
if (!name) {
  for (const s of slugs) console.log(`${stored.some((p) => p.id === s) ? 'approved ' : '         '}${s}  |  ${candidate(s)[0].title}`);
} else {
  if (!slugs.includes(name)) fail(`No candidate named ${name}.`);
  const passages = candidate(name);
  for (const p of passages) console.log(`\n[${p.locale}] ${p.title}\n${p.text}`);
  if (!values.by || !values.url) {
    console.log('\nNot approved. To approve both passages, add --by "Your name" --url /a-public-page');
  } else {
    const day = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
    const added = passages.map((p) => {
      const entry = { ...p, url: values.url! };
      return approvedPassage.parse({ id: name, ...entry, digest: passageDigest(entry), approvedBy: values.by, approvedOn: day(0), expiresOn: day(Number(values.days)) });
    });
    writeFileSync(store, JSON.stringify([...stored.filter((p) => p.id !== name), ...added], null, 2) + '\n');
    console.log(`\nApproved until ${added[0].expiresOn}. Visitors see it after the next deployment and "npm run concierge:ingest".`);
  }
}
