// Jabady AI with the whole founder archive, for the owner on this machine only.
//   npm run dev:owner
// Uses your own Claude Code sign-in: archive passages that match a question are sent to Claude.
// Never reachable from outside: the server listens on this machine, and the code refuses this mode in production.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

process.env.UV_THREADPOOL_SIZE = '48'; // before the first file is read

if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const dir = process.env.CONCIERGE_ARCHIVE_DIR;
if (!dir || !existsSync(dir)) {
  console.error('Set CONCIERGE_ARCHIVE_DIR in .env.local to the folder of the founder archive.');
  process.exit(1);
}
console.log('Reading the founder archive. The first time can take a few minutes.');
const started = Date.now();
const files = (await readdir(dir, { recursive: true })).map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.md') && !f.split('/').some((part) => part.startsWith('.')));
// Kept beside the archive, so private text never enters this project. Only changed files are read again.
const bundle = path.join(path.resolve(dir), '.cache', 'documents.json');
const known = new Map(existsSync(bundle) ? JSON.parse(await readFile(bundle, 'utf8')).map((d) => [d[0], d]) : []);
let read = 0;
const documents = [];
async function load(i) {
  const f = files[i];
  const file = path.join(dir, f), { mtimeMs, size } = await stat(file), old = known.get(f);
  if (old && old[2] === mtimeMs && old[3] === size) { documents[i] = old; return; }
  read += 1;
  documents[i] = [f, await readFile(file, 'utf8'), mtimeMs, size];
}
let next = 0;
await Promise.all(Array.from({ length: 48 }, async () => { while (next < files.length) await load(next++); }));
if (read || known.size !== files.length) {
  mkdirSync(path.dirname(bundle), { recursive: true });
  await writeFile(path.join(path.dirname(bundle), '.gitignore'), '*\n');
  await writeFile(bundle, JSON.stringify(documents));
}
console.log(`Founder archive: ${files.length} documents, ${read} read again, ${Math.round((Date.now() - started) / 1000)} s`);

spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', ...process.argv.slice(2)], {
  stdio: 'inherit', env: { ...process.env, JABADY_ARCHIVE_BUNDLE: bundle, JABADY_DIST_DIR: '.next/owner', CONCIERGE_BRAIN: 'claude-code', NEXT_PUBLIC_CONCIERGE_ENABLED: 'true' },
}).on('exit', (code) => process.exit(code ?? 0));
