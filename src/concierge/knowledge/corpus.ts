import { serviceRecord } from '@/ecosystem/services';
import {catalog,stages} from '@/ecosystem/catalog';
/**
 * The knowledge corpus: every document the concierge may cite, built from the
 * same typed content modules that render the site. The concierge therefore
 * cannot know more, or claim more, than the published site says.
 *
 * Every document carries source, owner/approval, language, version (content
 * hash), last-updated date, verification status and access class. Only
 * `verified` + `public` documents are retrievable as authoritative.
 */
import { conciergeConfig } from '../config';
import { createHash } from 'node:crypto';
import { site } from '@/config/site';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { offers, designPartner } from '@/content/offers';
import { engagements, engagementModels } from '@/content/engagements';
import { brandPillars, positioningPillars, challenges, methodology, principles, faqs } from '@/content/company';
import { conditions, purpose, vision, positioning, beliefs, antiGoals, horizons, longRangeVision } from '@/content/vision';
import { demonstrations, products, researchAreas, productStatusLabel } from '@/content/labs';
import { frontierAreas, frontierStatus } from '@/content/frontier';
import { articles } from '@/content/insights';
import { approvedPassages } from './approved';
import { testimonials } from '@/content/proof';

export type Collection =
  | 'company' | 'services' | 'solutions' | 'industries' | 'portfolio'
  | 'case_studies' | 'resources' | 'faq' | 'policies' | 'contact'
  /** The owner's private archive: local use only, never part of buildCorpus (archive.ts). */
  | 'archive';

export interface CorpusDocument {
  sourceKey: string;
  collection: Collection;
  title: string;
  url: string;
  language: 'en' | 'fr';
  owner: string;
  approvalStatus: 'approved' | 'pending';
  verificationStatus: 'verified' | 'unverified';
  accessClass: 'public' | 'internal';
  /** Sections become chunks; each keeps its heading for context. */
  sections: { heading: string; text: string }[];
  version: string;
  lastUpdated: string;
}

/** Content modules are versioned by git; the build date is the best "last updated" we can state. */
const CONTENT_DATE = process.env.CONCIERGE_CONTENT_DATE || new Date().toISOString().slice(0, 10);

const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

function doc(
  input: Omit<CorpusDocument, 'version' | 'lastUpdated' | 'language' | 'owner' | 'approvalStatus' | 'verificationStatus' | 'accessClass'> &
    Partial<Pick<CorpusDocument, 'verificationStatus' | 'accessClass' | 'owner'>>,
): CorpusDocument {
  const body = JSON.stringify(input.sections);
  return {
    language: 'en',
    owner: 'site-content',
    approvalStatus: 'approved',
    verificationStatus: 'verified',
    accessClass: 'public',
    ...input,
    version: createHash('sha256').update('chunks-v2' + input.url + input.title + body).digest('hex').slice(0, 16),
    lastUpdated: CONTENT_DATE,
  };
}

export function buildCorpus(): CorpusDocument[] {
  const docs: CorpusDocument[] = [];

  // ---------------- company
  docs.push(doc({
    sourceKey: 'company:overview', collection: 'company', title: `About ${site.name}`, url: '/company',
    sections: [
      { heading: 'What JABADY is', text: site.description },
      { heading: 'Value proposition', text: `${site.valueProposition} ${site.narrative}` },
      { heading: 'Brand structure', text: bullets(brandPillars.map((p) => `${p.name}: ${p.scope}`)) },
      { heading: 'How value is created', text: bullets(positioningPillars.map((p) => `${p.title}: ${p.text}`)) },
      { heading: 'Method', text: bullets(methodology.map((m) => `${m.step} ${m.title}: ${m.text}`)) },
      { heading: 'Principles', text: bullets(principles.map((p) => `${p.title}: ${p.text}`)) },
      { heading: 'Business challenges we address', text: bullets(challenges.map((c) => `${c.problem} → ${c.response} (capability: /capabilities/${c.capability})`)) },
    ],
  }));
  docs.push(doc({
    sourceKey: 'company:vision', collection: 'company', title: 'Vision & philosophy', url: '/company/vision',
    sections: [
      { heading: 'Purpose', text: purpose },
      { heading: 'Vision', text: vision },
      { heading: 'Positioning', text: `For: ${positioning.forWho}\nWhat we are: ${positioning.whatWeAre}\nUnlike: ${positioning.unlike}\nBecause: ${positioning.because}` },
      { heading: 'Conditions we design for (commitments in how we work, not results)', text: bullets(conditions.map((c) => `${c.title}: ${c.text}`)) },
      { heading: 'Beliefs', text: bullets(beliefs.map((b) => `${b.title}: ${b.text}`)) },
      { heading: 'Anti-goals', text: bullets(antiGoals.map((a) => `${a.title}: ${a.text}`)) },
      { heading: 'Long-term horizons (only the current one describes today)', text: bullets(horizons.map((h) => `${h.phase} (${h.timeframe}) ${h.title}${h.current ? ' [CURRENT]' : ' [AMBITION, not current operations]'}: ${h.text} Gate: ${h.gate}`)) },
      { heading: 'Long-range ambition (2040+; proposed direction)', text: `${longRangeVision.statement}\n${bullets(longRangeVision.foundations.map(x => `${x.title}: ${x.text}`))}\n${bullets([...longRangeVision.principles])}` },
    ],
  }));

  // ---------------- services
  for (const c of capabilities) {
    docs.push(doc({
      sourceKey: `capability:${c.slug}`, collection: 'services', title: c.title, url: `/capabilities/${c.slug}`,
      sections: [
        { heading: 'Summary', text: `${serviceRecord('capabilities',c.slug).label}. ${c.summary} ${c.description}` },
        { heading: 'Disciplines', text: bullets(c.disciplines.map((d) => `${d.name}: ${d.detail}`)) },
        { heading: 'Problems addressed', text: bullets(c.problems) },
        { heading: 'Deliverables', text: bullets(c.deliverables) },
        { heading: 'Technology stack', text: c.stack.join(', ') },
      ],
    }));
  }
  for (const o of offers) {
    docs.push(doc({
      sourceKey: `offer:${o.slug}`, collection: 'services', title: `${o.title} (starter offer, ${o.duration})`, url: `/offers#${o.slug}`,
      sections: [
        { heading: 'Summary', text: `${o.summary} Duration: ${o.duration}. For: ${o.forWho}` },
        { heading: 'Outcome', text: o.outcome },
        { heading: 'Includes', text: bullets(o.includes) },
        { heading: 'You provide', text: bullets(o.youProvide) },
        { heading: 'Not included', text: bullets(o.notIncluded) },
        { heading: 'Early exit', text: o.exit },
      ],
    }));
  }
  docs.push(doc({
    sourceKey: 'offers:design-partner', collection: 'services', title: designPartner.title, url: '/offers',
    sections: [{ heading: designPartner.title, text: `${designPartner.text}\n${bullets(designPartner.terms)}` }],
  }));
  docs.push(doc({
    sourceKey: 'engagements:models', collection: 'services', title: 'Engagement models', url: '/engagements',
    sections: [
      { heading: 'Engagement models', text: bullets(engagementModels.map((m) => `${m.model}: ${m.text}`)) },
      ...engagements.map((e) => ({
        heading: e.title,
        text: `For: ${e.audience}\nProblem: ${e.problem}\nDeliverables:\n${bullets(e.deliverables)}\nBoundaries:\n${bullets(e.boundaries)}\nStages: ${e.stages.join(' → ')}`,
      })),
    ],
  }));

  // ---------------- solutions
  for (const s of solutions) {
    docs.push(doc({
      sourceKey: `solution:${s.slug}`, collection: 'solutions', title: s.title, url: `/solutions/${s.slug}`,
      sections: [
        { heading: 'Problem', text: `${serviceRecord('solutions',s.slug).label}. ${s.summary} ${s.problem}` },
        { heading: 'Impact', text: bullets(s.impact) },
        { heading: 'Approach', text: s.approach },
        { heading: 'Architecture', text: bullets(s.architecture.map((a) => `${a.layer}: ${a.detail}`)) },
        { heading: 'Implementation', text: bullets(s.implementation.map((p) => `${p.phase}: ${p.detail}`)) },
        { heading: 'Outcome categories (not promised numbers)', text: bullets(s.outcomes) },
      ],
    }));
  }

  // ---------------- industries
  for (const i of industries) {
    docs.push(doc({
      sourceKey: `industry:${i.id}`, collection: 'industries', title: i.title, url: `/industries#${i.id}`,
      sections: [
        { heading: 'Summary', text: i.summary },
        { heading: 'Sectors', text: bullets(i.sectors.map((s) => `${s.name}: ${s.focus}`)) },
        { heading: 'Challenges', text: bullets(i.challenges) },
      ],
    }));
  }

  // ---------------- portfolio (labelled reference designs and products — never client work)
  for (const d of demonstrations) {
    docs.push(doc({
      sourceKey: `demonstration:${d.slug}`, collection: 'portfolio', title: `${d.title} [${d.kind}]`, url: '/products-labs#demonstrations',
      sections: [
        { heading: 'Nature', text: `This is a ${d.kind.toLowerCase()} in ${d.domain}, not a client case study.` },
        { heading: 'Summary', text: d.summary },
        { heading: 'Architecture', text: bullets(d.architecture) },
        { heading: 'What it shows', text: bullets(d.whatItShows) },
      ],
    }));
  }
  docs.push(doc({
    sourceKey: 'labs:products', collection: 'portfolio', title: 'Products & Labs', url: '/products-labs',
    sections: [
      ...products.map((p) => ({
        heading: `${p.name} (${productStatusLabel[p.status]})`,
        text: `${p.description} For: ${p.targetCustomer}. Problem: ${p.problem}. Status: ${productStatusLabel[p.status]}.\n${bullets(p.capabilities)}`,
      })),
      { heading: 'Research directions (not products)', text: bullets(researchAreas.map((r) => `${r.title}: ${r.text}`)) },
    ],
  }));

  // ---------------- case studies: published only with client approval
  docs.push(doc({
    sourceKey: 'case-studies:status', collection: 'case_studies', title: 'Client case studies', url: '/products-labs#demonstrations',
    sections: [{
      heading: 'Status',
      text: testimonials.length
        ? bullets(testimonials.map((t) => `"${t.quote}" — ${t.permission === 'named' ? `${t.person}, ` : ''}${t.role}, ${t.organization} (${t.sector})`))
        : 'JABADY does not publish client case studies or testimonials yet. References are published only with written client approval. The demonstrations on the Products & Labs page are labelled reference designs, not client deliveries.',
    }],
  }));

  // ---------------- resources
  for (const a of articles) {
    docs.push(doc({
      sourceKey: `insight:${a.slug}`, collection: 'resources', title: a.title, url: `/insights/${a.slug}`,
      sections: groupArticle(a.excerpt, a.body),
    }));
  }
  for (const f of frontierAreas) {
    docs.push(doc({
      sourceKey: `frontier:${f.slug}`, collection: 'resources', title: `${f.title} (${frontierStatus[f.status].label})`, url: `/frontier/${f.slug}`,
      sections: [
        { heading: 'Status', text: `${frontierStatus[f.status].label}: ${frontierStatus[f.status].meaning}` },
        { heading: 'Summary', text: `${f.summary} ${f.whyItMatters}` },
        { heading: 'Focus', text: bullets(f.focus.map((x) => `${x.name}: ${x.detail}`)) },
        { heading: 'Path', text: `Now: ${f.path.now}\nNext: ${f.path.next}\nLater: ${f.path.later}` },
      ],
    }));
  }

  // ---------------- faq
  docs.push(doc({
    sourceKey: 'faq:company', collection: 'faq', title: 'Frequently asked questions', url: '/company#faq',
    sections: faqs.map((f) => ({ heading: f.question, text: f.answer })),
  }));

  // ---------------- policies (how the concierge itself behaves)
  docs.push(doc({
    sourceKey: 'policy:concierge', collection: 'policies', title: 'How Jabady AI handles requests', url: '/legal/privacy',
    sections: [
      { heading: 'Pricing', text: 'JABADY does not publish prices. Every engagement is scoped first; the starter offers have a fixed scope and duration, and a quotation comes from the team after a scoping call. The assistant never quotes prices or commits to pricing.' },
      { heading: 'Data', text: `Conversations are stored to answer and improve the service and are deleted automatically ${conciergeConfig().security.retentionDays} days after they start. Each message is sent to the AI model provider that writes the answer. Contact details are stored only after explicit consent. Visitors can delete their conversation at any time from the assistant menu. Contact details and a request they agreed to send to the team are kept separately; the team deletes them on request. The privacy policy at /legal/privacy has the details.` },
      { heading: 'Guarantees', text: 'The assistant never guarantees return on investment, savings or outcomes: they depend on the process, the data and adoption.' },
      { heading: 'Actions', text: 'The assistant can search public information and prepare preliminary project briefs on its own. Saving contact details requires consent. Booking, cancelling or sending anything outside JABADY requires the visitor to approve the exact action first.' },
    ],
  }));

  // ---------------- contact
  docs.push(doc({
    sourceKey: 'contact:channels', collection: 'contact', title: 'Contact JABADY', url: '/contact',
    sections: [{
      heading: 'Contact',
      text: [
        'The contact form at /contact is the primary channel for project and partnership enquiries.',
        site.contact.responseCommitment,
        site.contact.email ? `Email: ${site.contact.email}` : 'No public email address or phone number is published.',
        'Office locations are not published.',
      ].join(' '),
    }],
  }));

  // ---------------- archive passages the owner approved for visitors
  for (const p of approvedPassages()) {
    const passage = doc({
      sourceKey: `approved:${p.id}:${p.locale}`, collection: 'portfolio', title: p.title, url: p.url, owner: p.approvedBy,
      sections: [{ heading: 'Direction under discussion, not an available service', text: p.text }],
    });
    docs.push({ ...passage, language: p.locale, lastUpdated: p.approvedOn });
  }

  for (const e of catalog) {
    const passage = doc({
      sourceKey:'ecosystem:'+e.id, collection:e.group==='industries'?'industries':'portfolio',
      title:e.title[0],url:'/'+e.id,
      sections:[{heading:stages[e.maturity][0],text:e.summary[0]+' '+e.detail[0]+' Status: '+stages[e.maturity][0]+'.'}],
    });
    docs.push({...passage,lastUpdated:e.lastVerifiedAt});
  }
  return docs;
}

function groupArticle(excerpt: string, body: { type: string; text?: string; items?: string[] }[]) {
  const sections: { heading: string; text: string }[] = [{ heading: 'Summary', text: excerpt }];
  let current: { heading: string; text: string } | null = null;
  for (const b of body) {
    if (b.type === 'h2') {
      current = { heading: b.text ?? '', text: '' };
      sections.push(current);
      continue;
    }
    const piece = b.type === 'list' ? bullets(b.items ?? []) : b.text ?? '';
    if (!current) {
      current = { heading: 'Introduction', text: '' };
      sections.push(current);
    }
    current.text = current.text ? `${current.text}\n${piece}` : piece;
  }
  return sections.filter((s) => s.text.trim());
}
