// Generate SVG placeholder images for Jabady Consulting website.
// - Team headshots: 400x400, navy gradient, gold initials
// - Blog posts:     1200x630 (OG size), category-colored gradient, white title
// - Case studies:   1200x630, navy gradient, gold title
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = '/home/z/my-project/public/images';
const TEAM_DIR = join(ROOT, 'team');
const BLOG_DIR = join(ROOT, 'blog');
const CASE_DIR = join(ROOT, 'case-studies');

for (const d of [TEAM_DIR, BLOG_DIR, CASE_DIR]) mkdirSync(d, { recursive: true });

// ---------- helpers ----------
function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Greedy word wrap based on estimated character width.
// `maxChars` is the soft cap; we try to balance lines.
function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

// Build <text> with multiple <tspan> lines, vertically centered around `cy`.
function multilineText({ lines, x, cy, fontSize, lineHeight = 1.2, fill = '#fff', fontWeight = 700, fontFamily = 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', textAnchor = 'middle' }) {
  const lh = fontSize * lineHeight;
  const total = lines.length;
  const startOffset = -((total - 1) / 2) * lh;
  const tspans = lines
    .map((line, i) => {
      const y = cy + startOffset + i * lh;
      return `      <tspan x="${x}" y="${y.toFixed(1)}">${escapeXml(line)}</tspan>`;
    })
    .join('\n');
  return `    <text
      x="${x}"
      y="${cy}"
      text-anchor="${textAnchor}"
      font-family="${escapeXml(fontFamily)}"
      font-size="${fontSize}"
      font-weight="${fontWeight}"
      fill="${fill}"
    >
${tspans}
    </text>`;
}

// ---------- TEAM ----------
// (name, slug) — initials use same logic as the existing JSX:
// member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')
const teamMembers = [
  { name: 'Ahmed Jabady', slug: 'ahmed-jabady', role: 'Founder & Chief Strategist' },
  { name: 'Dr. Sarah Ochieng', slug: 'sarah-ochieng', role: 'Head of AI & Data Science' },
  { name: 'James Mwangi', slug: 'james-mwangi', role: 'Lead Automation Architect' },
  { name: 'Fatima Hassan', slug: 'fatima-hassan', role: 'Head of Software Engineering' },
  { name: 'David Kimani', slug: 'david-kimani', role: 'Cloud & DevOps Lead' },
  { name: 'Grace Wanjiku', slug: 'grace-wanjiku', role: 'Head of Client Success' },
];

function initialsOf(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function teamSvg(member) {
  const initials = initialsOf(member.name);
  const size = 400;
  const gid = `g-${member.slug}`;
  const hid = `h-${member.slug}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${escapeXml(member.name)} avatar">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0D3B2E" />
      <stop offset="100%" stop-color="#1a5240" />
    </linearGradient>
    <radialGradient id="${hid}" cx="50%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.10" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#${gid})" />
  <rect width="${size}" height="${size}" fill="url(#${hid})" />
  <circle cx="${size / 2}" cy="${size / 2 - 8}" r="120" fill="#000" fill-opacity="0.06" />
  <text
    x="${size / 2}"
    y="${size / 2 + 8}"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    font-size="140"
    font-weight="700"
    letter-spacing="2"
    fill="#F5A623"
  >${escapeXml(initials)}</text>
</svg>
`;
  return svg;
}

// ---------- BLOG ----------
// Category → gradient colors. Picked to be dark enough that white title text
// passes WCAG AA contrast.
const blogCategoryGradients = {
  'AI & Automation':        ['#0D3B2E', '#1a5240'], // brand navy
  'Automation':             ['#1E3A8A', '#2563EB'], // blue
  'Generative AI':          ['#4F46E5', '#7C3AED'], // indigo → purple
  'Digital Transformation': ['#0F766E', '#0D9488'], // teal
  'Social Selling':        ['#9D174D', '#DB2777'], // pink/magenta
  'Machine Learning':       ['#1E1B4B', '#4F46E5'], // indigo
};

const blogPosts = [
  { id: 'ai-automation-guide-2025', title: 'The Complete Guide to AI Automation for SMEs in 2025', category: 'AI & Automation' },
  { id: 'choosing-automation-platform', title: 'n8n vs Make vs Zapier: Which Automation Platform is Right for Your Business?', category: 'Automation' },
  { id: 'rag-enterprise-knowledge', title: 'Building Enterprise RAG Systems: From Theory to Production', category: 'Generative AI' },
  { id: 'digital-transformation-roadmap', title: 'The 5-Phase Digital Transformation Roadmap That Actually Works', category: 'Digital Transformation' },
  { id: 'social-selling-automation', title: 'How to Build a Social Selling Machine That Captures 500+ Leads Monthly', category: 'Social Selling' },
  { id: 'predictive-analytics-business', title: 'Predictive Analytics for Business: From Data to Decisions', category: 'Machine Learning' },
];

function blogSvg(post) {
  const W = 1200, H = 630;
  const [c1, c2] = blogCategoryGradients[post.category] || ['#0D3B2E', '#1a5240'];
  const gid = `g-blog-${post.id}`;
  const hid = `h-blog-${post.id}`;
  // Wrap title into ~3-4 lines. Estimate ~32 chars/line at font-size 56 for 1200-wide canvas.
  const lines = wrapText(post.title, 32).slice(0, 4);
  const fontSize = lines.length > 3 ? 48 : 56;
  const titleBlock = multilineText({
    lines,
    x: W / 2,
    cy: H / 2 + 10,
    fontSize,
    fill: '#ffffff',
    fontWeight: 700,
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(post.title)}">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
    <radialGradient id="${hid}" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${gid})" />
  <rect width="${W}" height="${H}" fill="url(#${hid})" />
  <rect x="80" y="80" width="${W - 160}" height="${H - 160}" fill="none" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1" rx="8" />
  <text
    x="100"
    y="120"
    text-anchor="start"
    font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    font-size="22"
    font-weight="600"
    letter-spacing="3"
    fill="#F5A623"
  >${escapeXml(post.category.toUpperCase())}</text>
  <text
    x="100"
    y="170"
    text-anchor="start"
    font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    font-size="20"
    font-weight="500"
    fill="#ffffff"
    fill-opacity="0.65"
  >JABADY CONSULTING</text>
${titleBlock}
  <rect x="100" y="${H - 100}" width="60" height="4" fill="#F5A623" rx="2" />
</svg>
`;
  return svg;
}

// ---------- CASE STUDIES ----------
const caseStudies = [
  { id: 'sme-automation', title: 'SME Automation Transformation' },
  { id: 'crm-sales', title: 'CRM + Sales Automation System' },
  { id: 'ai-chatbot', title: 'AI Chatbot Deployment for Healthcare' },
  { id: 'social-lead-automation', title: 'Social Media Lead Automation' },
  { id: 'data-platform', title: 'Enterprise Data Intelligence Platform' },
  { id: 'saas-platform', title: 'SaaS Platform Development' },
];

function caseStudySvg(cs) {
  const W = 1200, H = 630;
  const gid = `g-cs-${cs.id}`;
  const hid = `h-cs-${cs.id}`;
  const lines = wrapText(cs.title, 30).slice(0, 3);
  const fontSize = lines.length > 2 ? 56 : 64;
  const titleBlock = multilineText({
    lines,
    x: W / 2,
    cy: H / 2 + 10,
    fontSize,
    fill: '#F5A623',
    fontWeight: 700,
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escapeXml(cs.title)} case study">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0D3B2E" />
      <stop offset="100%" stop-color="#1a5240" />
    </linearGradient>
    <radialGradient id="${hid}" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.10" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${gid})" />
  <rect width="${W}" height="${H}" fill="url(#${hid})" />
  <rect x="80" y="80" width="${W - 160}" height="${H - 160}" fill="none" stroke="#F5A623" stroke-opacity="0.20" stroke-width="1" rx="8" />
  <text
    x="100"
    y="120"
    text-anchor="start"
    font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    font-size="22"
    font-weight="600"
    letter-spacing="3"
    fill="#F5A623"
  >CASE STUDY</text>
  <text
    x="100"
    y="170"
    text-anchor="start"
    font-family="system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    font-size="20"
    font-weight="500"
    fill="#ffffff"
    fill-opacity="0.65"
  >JABADY CONSULTING</text>
${titleBlock}
  <rect x="100" y="${H - 100}" width="60" height="4" fill="#F5A623" rx="2" />
</svg>
`;
  return svg;
}

// ---------- write everything ----------
let count = 0;
const written = [];

for (const m of teamMembers) {
  const path = join(TEAM_DIR, `${m.slug}.svg`);
  writeFileSync(path, teamSvg(m), 'utf8');
  written.push(path);
  count++;
}

for (const p of blogPosts) {
  const path = join(BLOG_DIR, `${p.id}.svg`);
  writeFileSync(path, blogSvg(p), 'utf8');
  written.push(path);
  count++;
}

for (const c of caseStudies) {
  const path = join(CASE_DIR, `${c.id}.svg`);
  writeFileSync(path, caseStudySvg(c), 'utf8');
  written.push(path);
  count++;
}

console.log(`Wrote ${count} SVG files:`);
for (const p of written) console.log('  ' + p);
