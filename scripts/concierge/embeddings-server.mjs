/**
 * Embeddings on this machine, for pgvector: npm run concierge:embeddings (keep it running, then npm run concierge:ingest).
 *
 * Serves POST /v1/embeddings in the common format on 127.0.0.1 only. The text never leaves the machine. Nothing is added
 * to the site's dependencies: the library and the model (about 450 MB) live in %LOCALAPPDATA%/jabady-embeddings, outside
 * OneDrive. First time, in that folder: npm install @huggingface/transformers@4.3.2. The model downloads on first start.
 *
 * JABADY_EMBEDDINGS_HOME, CONCIERGE_EMBEDDINGS_MODEL and PORT (3590) can be changed in the environment.
 */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const home = process.env.JABADY_EMBEDDINGS_HOME || path.join(process.env.LOCALAPPDATA || path.join(homedir(), '.local', 'share'), 'jabady-embeddings');
const model = process.env.CONCIERGE_EMBEDDINGS_MODEL || 'Xenova/multilingual-e5-small';
const port = Number(process.env.PORT || 3590);

let lib;
try {
  lib = await import(pathToFileURL(createRequire(path.join(home, 'package.json')).resolve('@huggingface/transformers')).href);
} catch (err) {
  console.error(`The embedding library is not installed. In ${home}, run: npm install @huggingface/transformers@4.3.2\n${err.message}`);
  process.exit(1);
}
const { env, pipeline } = lib.default ?? lib;
env.cacheDir = path.join(home, 'cache');
const extract = await pipeline('feature-extraction', model, { dtype: 'q8' });

createServer(async (req, res) => {
  const reply = (status, body) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));
  if (req.method !== 'POST' || req.url !== '/v1/embeddings') return reply(404, { error: 'POST /v1/embeddings only' });
  try {
    let raw = '';
    for await (const part of req) if ((raw += part).length > 2_000_000) return reply(413, { error: 'too large' });
    const body = JSON.parse(raw);
    if (body.model !== model) return reply(400, { error: `this server runs ${model}` });
    const input = [body.input].flat();
    if (!input.length || input.length > 64 || input.some((t) => typeof t !== 'string' || !t)) return reply(400, { error: 'input: 1 to 64 texts' });
    const vectors = (await extract(input, { pooling: 'mean', normalize: true })).tolist();
    reply(200, { model, data: vectors.map((embedding, index) => ({ index, embedding })) });
  } catch (err) {
    reply(err instanceof SyntaxError ? 400 : 500, { error: err.message });
  }
}).listen(port, '127.0.0.1', () => console.log(`Embeddings: http://127.0.0.1:${port}/v1 (${model})`));
