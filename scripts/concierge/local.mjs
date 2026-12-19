// Jabady AI on this machine, with one command:
//   npm run concierge:local [-- --port 3000] [-- --brain central-brain]
// Starts what is not already running: Postgres with pgvector (Docker), the embedding model, then the site. Creates the
// tables and brings the index up to date with the pages on the way. Ctrl+C stops the site and the embedding model; the
// database keeps running.
//
// Answers use your own Claude Code sign-in and only on this machine. The founder archive stays closed here: that is
// npm run dev:owner.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { connect } from 'node:net';
import { homedir } from 'node:os';
import path from 'node:path';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const env = process.env;
const option = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : fallback; };
const port = option('port', '3000');
const brain = option('brain', 'claude-code');
const stop = (why) => { console.error(`\n${why}`); process.exit(1); };
const loopback = (host) => ['localhost', '127.0.0.1', '[::1]'].includes(host);
const run = (args, extra = {}) => spawnSync(process.execPath, args, { stdio: 'inherit', env: { ...env, ...extra } }).status === 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Postgres with pgvector. This script migrates and re-indexes, so it must never touch a remote database.
env.DATABASE_URL ||= 'postgresql://jabady:jabady@localhost:5433/jabady';
env.DATABASE_URL_UNPOOLED ||= env.DATABASE_URL;
const database = new URL(env.DATABASE_URL);
for (const url of [database, new URL(env.DATABASE_URL_UNPOOLED)]) if (!loopback(url.hostname)) stop(`DATABASE_URL points to ${url.hostname}. This command only works on a database on this machine.`);
const listening = () => new Promise((resolve) => {
  const socket = connect(Number(database.port || 5432), database.hostname.replace(/[[\]]/g, ''));
  const done = (ok) => { socket.destroy(); resolve(ok); };
  socket.setTimeout(2000, () => done(false)).once('connect', () => done(true)).once('error', () => done(false));
});
console.log('1/4 Database');
if (!await listening()) {
  const up = spawnSync('docker', ['compose', 'up', '-d', '--wait', 'db'], { stdio: 'inherit' });
  if (up.status !== 0) stop('The database did not start. Open Docker Desktop, wait until it is ready, and try again.');
}
// Recent npm versions skip Prisma's install script, which creates this. Only when missing: Windows locks it while a site runs.
if (!existsSync('node_modules/.prisma/client/index.js') && !run(['node_modules/prisma/build/index.js', 'generate'])) stop('The database client could not be generated.');
if (!run(['node_modules/prisma/build/index.js', 'migrate', 'deploy'])) stop('The tables could not be created.');

// 2. Embeddings. Another provider set in .env.local is respected; otherwise the model runs here.
console.log('\n2/4 Search by meaning');
if (env.CONCIERGE_EMBEDDINGS_PROVIDER !== 'openai-compatible') Object.assign(env, {
  CONCIERGE_EMBEDDINGS_PROVIDER: 'openai-compatible', CONCIERGE_EMBEDDINGS_BASE_URL: 'http://127.0.0.1:3590/v1',
  CONCIERGE_EMBEDDINGS_MODEL: 'Xenova/multilingual-e5-small', CONCIERGE_EMBEDDINGS_API_KEY: 'local',
  CONCIERGE_EMBEDDINGS_QUERY_PREFIX: 'query: ', CONCIERGE_EMBEDDINGS_PASSAGE_PREFIX: 'passage: ', CONCIERGE_EMBEDDINGS_MIN_ABOVE_AVERAGE: '0.04',
});
const embeddings = new URL(env.CONCIERGE_EMBEDDINGS_BASE_URL);
let service = null;
process.on('exit', () => service?.kill());
if (loopback(embeddings.hostname)) {
  const answers = () => fetch(`${env.CONCIERGE_EMBEDDINGS_BASE_URL.replace(/\/$/, '')}/embeddings`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(5000),
    body: JSON.stringify({ model: env.CONCIERGE_EMBEDDINGS_MODEL, input: ['ready?'] }),
  }).then((r) => r.ok, () => false);
  if (await answers()) console.log('Already running.');
  else {
    const home = env.JABADY_EMBEDDINGS_HOME || path.join(env.LOCALAPPDATA || path.join(homedir(), '.local', 'share'), 'jabady-embeddings');
    if (!existsSync(path.join(home, 'node_modules', '@huggingface', 'transformers'))) {
      console.log(`First time: installing the embedding library in ${home}. The model (about 450 MB) downloads next.`);
      mkdirSync(home, { recursive: true });
      if (!existsSync(path.join(home, 'package.json'))) writeFileSync(path.join(home, 'package.json'), '{ "private": true }\n');
      if (spawnSync('npm install @huggingface/transformers@4.3.2', { cwd: home, shell: true, stdio: 'inherit' }).status !== 0) stop('The embedding library could not be installed.');
    }
    service = spawn(process.execPath, ['scripts/concierge/embeddings-server.mjs'], { stdio: 'inherit', env: { ...env, PORT: embeddings.port || '80' } });
    // Long enough for the first download. A crash ends the wait at once.
    for (const deadline = Date.now() + 15 * 60_000; !await answers(); await sleep(500)) {
      if (service.exitCode !== null) stop(`The embedding service stopped. Is port ${embeddings.port} used by another program?`);
      if (Date.now() > deadline) stop('The embedding service did not become ready in 15 minutes.');
    }
  }
}

// 3. Index: only changed pages are written and embedded again.
console.log('\n3/4 Knowledge index');
if (!run(['node_modules/tsx/dist/cli.mjs', 'scripts/concierge/ingest.ts'])) stop('The knowledge index could not be updated.');

// 4. The site.
if (brain === 'claude-code' && spawnSync(env.CONCIERGE_CLAUDE_CODE_BIN || 'claude', ['--version'], { stdio: 'ignore', windowsHide: true }).status !== 0) {
  stop('Claude Code was not found. Install it and sign in, or set CONCIERGE_CLAUDE_CODE_BIN in .env.local.');
}
console.log(`\n4/4 Site, answering with ${brain}: http://localhost:${port}/ai-concierge\n`);
spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', port], {
  // The same build folder as dev:owner: separate from npm run dev, so both can run at once.
  stdio: 'inherit', env: { ...env, CONCIERGE_BRAIN: brain, CONCIERGE_ARCHIVE_DIR: '', JABADY_DIST_DIR: '.next/owner', NEXT_PUBLIC_CONCIERGE_ENABLED: 'true' },
}).on('exit', (code) => process.exit(code ?? 0));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {}); // the site gets it too, and its exit ends this script
