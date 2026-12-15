import {catalog,stages} from '@/ecosystem/catalog';
import { absoluteUrl, site } from '@/config/site';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { frontierAreas, frontierStatus } from '@/content/frontier';
import { articles } from '@/content/insights';
import { offers } from '@/content/offers';

type Link = { title: string; path: string; note: string };

function section(title: string, links: Link[]) {
  return [`## ${title}`, '', ...links.map((l) => `- [${l.title}](${absoluteUrl(l.path)}): ${l.note}`)].join('\n');
}

/**
 * /llms.txt: a plain-text map of the site for AI assistants and search tools
 * (llmstxt.org format). Built from the same content as the pages, so it cannot
 * claim more than the site does: frontier areas carry their status.
 */
export function buildLlmsTxt() {
  return [
    `# ${site.brandName}`,
    '',
    `> ${site.description}`,
    '',
    'Delivered today: the capability domains and solutions below. Frontier areas are where the company is heading over the next five to ten years; each is labelled with its status, and areas marked "Exploring" are research directions, not services. JABADY does not publish client case studies yet; the demonstrations in Labs are labelled reference designs.',
    '',
    section('Starter offers (fixed scope, available now)', offers.map((o) => ({ title: o.title, path: `/offers#${o.slug}`, note: `${o.duration}. ${o.summary}` }))),
    '',
    section('Capabilities (delivered today)', capabilities.map((c) => ({ title: c.title, path: `/capabilities/${c.slug}`, note: c.summary }))),
    '',
    section('Solutions', solutions.map((s) => ({ title: s.title, path: `/solutions/${s.slug}`, note: s.summary }))),
    '',
    section('Industries', industries.map((i) => ({ title: i.title, path: `/industries#${i.id}`, note: i.summary }))),
    '',
    section(
      'Frontier technologies (five-to-ten-year direction)',
      frontierAreas.map((a) => ({ title: a.title, path: `/frontier/${a.slug}`, note: `${frontierStatus[a.status].label}. ${a.summary}` })),
    ),
    '',
    section('Insights', articles.map((a) => ({ title: a.title, path: `/insights/${a.slug}`, note: a.excerpt }))),
    '',
    section('Ecosystem and research directions',catalog.map(e=>({title:e.title[0],path:'/'+e.id,note:stages[e.maturity][0]+'. '+e.summary[0]}))),
    '',
    section('Company', [
      { title: 'About JABADY', path: '/company', note: 'Who we are, principles and FAQ.' },
      { title: 'Vision & philosophy', path: '/company/vision', note: 'Purpose, positioning, beliefs, anti-goals and the four long-term horizons, each with the condition for moving on.' },
      { title: 'Products & Labs', path: '/products-labs', note: 'Free tools available now, research directions and labelled reference designs.' },
      { title: 'Engagement models', path: '/engagements', note: 'How projects are scoped and delivered.' },
      { title: 'Contact', path: '/contact', note: 'Project and partnership enquiries.' },
    ]),
    '',
  ].join('\n');
}
