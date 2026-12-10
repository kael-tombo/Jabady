#!/usr/bin/env node
/**
 * Crawls every page in the sitemap of a running site and reports:
 *  - internal links that do not return 200, and #anchors that do not exist
 *  - pages without exactly one <h1>, or with skipped heading levels
 *  - duplicate ids, images without alt, and links without an accessible name
 *  - titles longer than a search result shows (60 characters), or no description
 *
 * Usage: npm run check:site            (defaults to http://localhost:3000)
 *        npm run check:site -- https://example.com
 * Exits with code 1 when anything is found, so it can gate a deploy.
 */
const base = (process.argv[2] || process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');

async function get(path) {
  const res = await fetch(base + path, { redirect: 'manual' });
  return { status: res.status, html: res.status === 200 ? strip(await res.text()) : '' };
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function pageIssues(html) {
  const issues = [];
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  if (!title) issues.push('no <title>');
  else if (title.length > 60) issues.push(`title is ${title.length} characters (max 60): ${title}`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) issues.push('no meta description');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) issues.push(`${h1} <h1> elements`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const skip = levels.findIndex((l, i) => i > 0 && l > levels[i - 1] + 1);
  if (skip > 0) issues.push(`heading skips h${levels[skip - 1]} → h${levels[skip]}`);
  const ids = idsOf(html);
  const dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
  if (dup.length) issues.push(`duplicate ids: ${dup.join(', ')}`);
  const noAlt = (html.match(/<img\b(?![^>]*\salt=)[^>]*>/g) || []).length;
  if (noAlt) issues.push(`${noAlt} image(s) without alt`);
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const text = m[2].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').trim();
    if (!text && !/aria-label=/.test(m[1]) && !/alt="[^"]+"/.test(m[2])) {
      issues.push(`link without a name: ${(m[1].match(/href="[^"]*"/) || ['?'])[0]}`);
    }
  }
  return issues;
}

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text()).catch(() => '');
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
if (pages.length === 0) {
  console.error(`No pages found in ${base}/sitemap.xml. Is the site running?`);
  process.exit(1);
}

const problems = [];
const ids = new Map();
const links = new Map();
for (const page of pages) {
  const { status, html } = await get(page);
  if (status !== 200) { problems.push(`${page}: returned ${status}`); continue; }
  ids.set(page, new Set(idsOf(html)));
  for (const issue of pageIssues(html)) problems.push(`${page}: ${issue}`);
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('/_next') || href.startsWith('//')) continue;
    if (!links.has(href)) links.set(href, page);
  }
}

for (const [href, from] of links) {
  const [path, hash] = href.split('#');
  const target = path || '/';
  if (!ids.has(target)) {
    const { status, html } = await get(target);
    if (status !== 200) { problems.push(`${from}: link to ${href} returned ${status}`); continue; }
    ids.set(target, new Set(idsOf(html)));
  }
  if (hash && !ids.get(target).has(hash)) problems.push(`${from}: link to ${href} has no matching id`);
}

for (const p of problems) console.log(`✗ ${p}`);
console.log(`${pages.length} pages, ${links.size} internal links, ${problems.length} problem(s) on ${base}`);
process.exit(problems.length ? 1 : 0);
