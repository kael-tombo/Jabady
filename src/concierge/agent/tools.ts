/**
 * Controlled tool registry.
 *
 * Every tool has a strict zod schema, an execution class and a handler. The
 * class is enforced by the backend (policy.ts), never by the model:
 *
 *   autonomous  — runs immediately (read-only or draft-only)
 *   conditional — runs only if the visitor's recorded consent exists in the DB
 *   approval    — never runs from a model call; it creates an ApprovalRequest
 *                 bound to the exact parameters, which the visitor approves in
 *                 the UI (POST /api/v1/approvals/:id). Only then does it run.
 *
 * No tool exposes SQL, shell, filesystem or arbitrary HTTP access.
 */
import { z } from 'zod';
import { db } from '@/lib/db';
import { isEmailConfigured, notifyNewLead, sendEmail } from '@/lib/email';
import { site, absoluteUrl } from '@/config/site';
import { offers } from '@/content/offers';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { challenges } from '@/content/company';
import { retrieve, type Passage } from '../knowledge/retrieve';
import type { Collection } from '../knowledge/corpus';
import { buildCorpus } from '../knowledge/corpus';
import { tokenize, expandQuery } from '../knowledge/text';
import { bookingAdapter, BookingError } from '../booking';
import { briefSchema, renderBrief, qualificationSchema, qualificationCompleteness, stageFor } from './brief';
import { consentText, type ConciergeLocale } from '../i18n';
import { redactEmail } from '../security';
import { audit, newestFirst } from '../repo';
import { CitationRegistry, type CitedPassage } from './citations';

export type ExecutionClass = 'autonomous' | 'conditional' | 'approval';
export type ConsentPurpose = 'contact_follow_up' | 'booking' | 'handoff';

export interface ToolContext {
  conversationId: string;
  locale: ConciergeLocale;
  runId?: string;
  /** Numbers passages for citation, consistently across the turn (see citations.ts). */
  citations?: CitationRegistry;
}

export type Card =
  | { type: 'brief'; briefId?: string; title: string; markdown: string; saved: boolean }
  | { type: 'approval'; approvalId: string; tool: string; summary: string; params: Record<string, unknown>; expiresAt: string; consent?: { purpose: ConsentPurpose; text: string; version: string } }
  | { type: 'consent'; purpose: ConsentPurpose; text: string; version: string; reason: string }
  | { type: 'slots'; provider: string; timeZone: string; slots: { start: string; end: string }[]; schedulingUrl?: string }
  | { type: 'link'; label: string; url: string }
  | { type: 'handoff'; status: 'requested' }
  | { type: 'lead'; status: string }
  | { type: 'email_draft'; subject: string; body: string };

export type ToolOutcome =
  | { status: 'ok'; data: unknown; card?: Card; sources?: CitedPassage[] }
  | { status: 'error'; error: string };

export interface ToolDef<S extends z.ZodType = z.ZodType> {
  name: string;
  description: string;
  executionClass: ExecutionClass;
  /** Whether the integration behind it is set up here. Absent: always. An action that cannot work is not offered. */
  available?: () => boolean;
  /** Conditional tools: the consent purpose that must be on record. */
  consent?: ConsentPurpose;
  schema: S;
  /** Approval tools: human-readable summary of exactly what will happen. */
  summarize?: (input: z.infer<S>, locale: ConciergeLocale) => string;
  /** Approval tools: server-side checks before an approval request is even created. */
  precheck?: (input: z.infer<S>, ctx: ToolContext) => Promise<string | null>;
  run: (input: z.infer<S>, ctx: ToolContext) => Promise<ToolOutcome>;
}

const define = <S extends z.ZodType>(t: ToolDef<S>) => t as unknown as ToolDef;

/**
 * Tells the team about a request, like the contact page does. The request is already stored (/admin/leads), so a failed
 * email never fails it; the real outcome is recorded and returned.
 */
export async function notifyTeamOfLead(conversationId: string, lead: { name: string; email: string; summary: string }): Promise<boolean> {
  const mail = await notifyNewLead({ name: lead.name, email: lead.email, type: 'Jabady AI', summary: lead.summary });
  await audit('system', 'lead.notification', conversationId, { sent: mail.success, ...(mail.message ? { detail: mail.message } : {}) });
  return mail.success;
}

const bookingAvailable = () => bookingAdapter() !== null;

const COLLECTIONS = ['company', 'services', 'solutions', 'industries', 'portfolio', 'case_studies', 'resources', 'faq', 'policies', 'contact'] as const;
const email = z.string().trim().toLowerCase().max(200).regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'invalid email');
const name = z.string().trim().min(1).max(120);

const cite = (ctx: ToolContext, passages: Passage[]) => (ctx.citations ?? new CitationRegistry()).assign(passages);

function passageData(p: CitedPassage[]) {
  return p.map((x) => ({ ref: x.ref, id: x.id, title: x.title, url: x.url, collection: x.collection, score: x.score, text: x.text }));
}

function docSections(sourceKey: string) {
  const d = buildCorpus().find((x) => x.sourceKey === sourceKey);
  return d ? { title: d.title, url: d.url, collection: d.collection, content: d.sections.map((s) => `## ${s.heading}\n${s.text}`).join('\n\n') } : null;
}

function overlap(a: string, b: string) {
  const ta = new Set(tokenize(expandQuery(a)));
  return tokenize(b).filter((t) => ta.has(t)).length;
}

const AUTOMATION_SIGNALS: { pattern: RegExp; category: string; capability: string; offer?: string; considerations: string }[] = [
  { pattern: /invoice|facture|form|formulaire|pdf|scan|document|contrat|contract|extraction/i, category: 'Document intelligence and extraction', capability: 'intelligent-automation', considerations: 'Document variety, accuracy threshold per field, human review for low-confidence extractions.' },
  { pattern: /copy|paste|copier|coller|re-?key|saisie|data entry|spreadsheet|excel|tableur/i, category: 'Workflow and data-entry automation', capability: 'intelligent-automation', considerations: 'System APIs or integration access, exception handling, audit trail of automated changes.' },
  { pattern: /search|recherche|find|trouver|policy|politique|manual|manuel|procedure|knowledge|connaissance|faq/i, category: 'Knowledge assistant (retrieval with citations)', capability: 'enterprise-ai-engineering', considerations: 'Document collection quality, access rights per user, evaluation set for answer accuracy.' },
  { pattern: /report|rapport|dashboard|tableau de bord|kpi|forecast|prevision|prévision|analytics|analyse/i, category: 'Reporting and decision intelligence', capability: 'data-intelligence-engineering', considerations: 'Data sources and their reliability, definitions of metrics, refresh frequency.' },
  { pattern: /email|e-mail|courriel|ticket|support|request|demande|triage|routing|routage/i, category: 'Request triage and routing', capability: 'intelligent-automation', considerations: 'Volume and categories of requests, escalation rules, quality monitoring.' },
  { pattern: /erp|crm|sap|salesforce|integration|intégration|api|systems?|systèmes?|silo/i, category: 'System integration', capability: 'enterprise-software-integration', considerations: 'API availability, data ownership, change management across systems.' },
  { pattern: /machine|equipment|équipement|sensor|capteur|downtime|panne|maintenance|quality|qualité|inspection/i, category: 'Industrial monitoring and predictive maintenance', capability: 'applied-industrial-intelligence', considerations: 'Sensor coverage and data history, connectivity at the site, cost of false alarms.' },
];

function offersFor(capabilitySlugs: string[]) {
  const solSlugs = new Set(solutions.filter((s) => s.capabilities.some((c) => capabilitySlugs.includes(c))).map((s) => s.slug));
  return offers.filter((o) => o.solution && solSlugs.has(o.solution)).map((o) => ({ slug: o.slug, title: o.title, duration: o.duration, url: `/offers#${o.slug}` }));
}

// ===================================================================== tools
export const tools: ToolDef[] = [
  // ------------------------------------------------------------- knowledge
  define({
    name: 'search_knowledge',
    description: 'Search verified JABADY knowledge (company, services, offers, solutions, industries, labelled reference designs, insights, FAQ, policies, contact). Write the query in English for best results. Returns passages with ref numbers to cite as [n].',
    executionClass: 'autonomous',
    schema: z.object({ query: z.string().trim().min(2).max(300), collections: z.array(z.enum(COLLECTIONS)).max(5).optional() }).strict(),
    async run({ query, collections }, ctx) {
      const r = await retrieve(query, { collections: collections as Collection[] | undefined });
      const passages = cite(ctx, r.passages);
      return {
        status: 'ok',
        data: { mode: r.mode, sufficient: r.passages.length > 0, passages: passageData(passages) },
        sources: passages,
      };
    },
  }),
  define({
    name: 'get_company_profile',
    description: 'Get the verified JABADY company profile: what the company does, brand structure, method, principles and positioning.',
    executionClass: 'autonomous',
    schema: z.object({}).strict(),
    async run() {
      return { status: 'ok', data: { overview: docSections('company:overview'), vision: docSections('company:vision'), contact: docSections('contact:channels') } };
    },
  }),
  define({
    name: 'get_service_details',
    description: `Get full details of a capability or starter offer. Capability slugs: ${capabilities.map((c) => c.slug).join(', ')}. Offer slugs: ${offers.map((o) => o.slug).join(', ')}.`,
    executionClass: 'autonomous',
    schema: z.object({ slug: z.string().trim().min(2).max(80) }).strict(),
    async run({ slug }) {
      const d = docSections(`capability:${slug}`) ?? docSections(`offer:${slug}`);
      return d ? { status: 'ok', data: d } : { status: 'error', error: `No service with slug "${slug}".` };
    },
  }),
  define({
    name: 'get_solution_details',
    description: `Get full details of a solution. Slugs: ${solutions.map((s) => s.slug).join(', ')}.`,
    executionClass: 'autonomous',
    schema: z.object({ slug: z.string().trim().min(2).max(80) }).strict(),
    async run({ slug }) {
      const d = docSections(`solution:${slug}`);
      return d ? { status: 'ok', data: d } : { status: 'error', error: `No solution with slug "${slug}".` };
    },
  }),
  define({
    name: 'get_verified_case_studies',
    description: 'Get client case studies and testimonials that the clients approved for publication, plus the labelled reference designs. Use before mentioning any client work.',
    executionClass: 'autonomous',
    schema: z.object({}).strict(),
    async run() {
      return { status: 'ok', data: { caseStudies: docSections('case-studies:status'), referenceDesigns: buildCorpus().filter((d) => d.collection === 'portfolio').map((d) => ({ title: d.title, url: d.url })) } };
    },
  }),

  // ------------------------------------------------------------- discovery
  define({
    name: 'analyze_business_challenge',
    description: 'Map a business challenge to JABADY capabilities, solutions and starter offers, and list what is still unknown to qualify it. Use when the visitor describes a problem.',
    executionClass: 'autonomous',
    schema: z.object({
      description: z.string().trim().min(10).max(2000),
      industry: z.string().trim().max(120).optional(),
      knownFacts: qualificationSchema.optional(),
    }).strict(),
    async run({ description, industry, knownFacts }, ctx) {
      const matched = challenges
        .map((c) => ({ ...c, score: overlap(description, `${c.problem} ${c.response}`) }))
        .filter((c) => c.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
      const r = await retrieve(`${description} ${industry ?? ''}`, { collections: ['services', 'solutions', 'industries'], topK: 5 });
      const passages = cite(ctx, r.passages);
      const caps = [...new Set([...matched.map((m) => m.capability), ...r.passages.filter((p) => p.url.startsWith('/capabilities/')).map((p) => p.url.split('/')[2])])].slice(0, 3);
      const q = qualificationCompleteness(knownFacts ?? {});
      return {
        status: 'ok',
        data: {
          matchedChallenges: matched.map(({ problem, response, capability }) => ({ problem, response, capabilityUrl: `/capabilities/${capability}` })),
          relevantCapabilities: caps.map((slug) => ({ slug, title: capabilities.find((c) => c.slug === slug)?.title, url: `/capabilities/${slug}` })),
          relevantOffers: offersFor(caps),
          passages: passageData(passages),
          qualification: { completeness: q.completeness, stillUnknown: q.missing },
          guidance: 'Ask at most two of the unknown points at a time, starting with the most important. Do not promise outcomes or numbers.',
        },
        sources: passages,
      };
    },
  }),
  define({
    name: 'identify_automation_opportunities',
    description: 'Identify automation opportunities in a described process (repetitive tasks, documents, data entry, reporting, triage, integrations, equipment). Returns categories with considerations and matching offers.',
    executionClass: 'autonomous',
    schema: z.object({
      processDescription: z.string().trim().min(10).max(2500),
      repetitiveTasks: z.array(z.string().trim().min(2).max(200)).max(10).optional(),
      volume: z.string().trim().max(200).optional(),
      systems: z.array(z.string().trim().min(1).max(80)).max(10).optional(),
    }).strict(),
    async run({ processDescription, repetitiveTasks, volume, systems }) {
      const text = [processDescription, ...(repetitiveTasks ?? []), ...(systems ?? [])].join(' ');
      const found = AUTOMATION_SIGNALS.filter((s) => s.pattern.test(text));
      const caps = [...new Set(found.map((f) => f.capability))];
      return {
        status: 'ok',
        data: {
          opportunities: found.map((f) => ({ category: f.category, capabilityUrl: `/capabilities/${f.capability}`, considerations: f.considerations })),
          relevantOffers: offersFor(caps),
          volumeProvided: Boolean(volume),
          caveat: 'These are candidate opportunities from the description, not an assessment. Value depends on volumes, data access and exceptions, which a scoping call or the AI Opportunity Sprint establishes.',
        },
      };
    },
  }),
  define({
    name: 'recommend_solution',
    description: 'Recommend the most relevant JABADY solutions and the starter offer to begin with, for a described problem and constraints.',
    executionClass: 'autonomous',
    schema: z.object({ problem: z.string().trim().min(10).max(2000), constraints: z.array(z.string().trim().min(2).max(200)).max(10).optional() }).strict(),
    async run({ problem, constraints }, ctx) {
      const r = await retrieve(`${problem} ${(constraints ?? []).join(' ')}`, { collections: ['solutions', 'services'], topK: 6 });
      const passages = cite(ctx, r.passages);
      const sol = [...new Set(r.passages.filter((p) => p.url.startsWith('/solutions/')).map((p) => p.url.split('/')[2]))].slice(0, 3);
      const recommendedOffers = offers.filter((o) => o.solution && sol.includes(o.solution));
      const startWith = recommendedOffers[0] ?? offers.find((o) => o.slug === 'ai-opportunity-sprint');
      return {
        status: 'ok',
        data: {
          solutions: sol.map((slug) => ({ slug, title: solutions.find((s) => s.slug === slug)?.title, url: `/solutions/${slug}` })),
          startWith: startWith ? { slug: startWith.slug, title: startWith.title, duration: startWith.duration, exit: startWith.exit, url: `/offers#${startWith.slug}` } : null,
          passages: passageData(passages),
          rule: 'Explain fit and trade-offs from the passages. Never guarantee ROI or quote prices.',
        },
        sources: passages,
      };
    },
  }),
  define({
    name: 'generate_project_brief',
    description: 'Generate a structured preliminary project brief from what the visitor said. Use only facts from the conversation; put unknowns in openQuestions. The brief is shown to the visitor, not saved.',
    executionClass: 'autonomous',
    schema: briefSchema,
    async run(brief, ctx) {
      const markdown = renderBrief(brief, ctx.locale);
      return { status: 'ok', data: { rendered: true, locale: ctx.locale, note: 'Shown to the visitor as a card below your reply, whatever you write before or after it. Offer to save it (requires consent).' }, card: { type: 'brief', title: brief.projectTitle, markdown, saved: false } };
    },
  }),
  define({
    name: 'save_project_brief',
    description: 'Save the last brief shown to the visitor, exactly as they saw it, for the JABADY team to review. To change it, show a new one first (generate_project_brief). Requires the visitor\'s recorded consent to follow-up.',
    executionClass: 'conditional',
    consent: 'contact_follow_up',
    // No brief in the arguments: the visitor agrees to what they saw, not to a version rewritten at saving time.
    schema: z.object({}).strict(),
    async run(_i, ctx) {
      const shown = await db.toolExecution.findFirst({
        where: { conversationId: ctx.conversationId, tool: 'generate_project_brief', status: 'succeeded' }, orderBy: newestFirst,
      });
      if (!shown) return { status: 'error', error: 'No brief has been shown in this conversation. Show one with generate_project_brief first.' };
      const brief = briefSchema.parse(shown.input);
      const locale = (shown.output as { locale?: ConciergeLocale } | null)?.locale ?? ctx.locale;
      const markdown = renderBrief(brief, locale);
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' } });
      const row = await db.projectBrief.create({
        data: { conversationId: ctx.conversationId, leadId: lead?.id, title: brief.projectTitle, data: brief, markdown, status: 'saved' },
      });
      if (lead && ['new', 'discovering', 'qualified'].includes(lead.status)) {
        await db.lead.update({ where: { id: lead.id }, data: { status: 'review_required' } });
      }
      await audit(`visitor:${ctx.conversationId}`, 'brief.saved', row.id);
      return { status: 'ok', data: { briefId: row.id, linkedToLead: Boolean(lead), createdAt: row.createdAt }, card: { type: 'brief', briefId: row.id, title: row.title, markdown, saved: true } };
    },
  }),

  // ------------------------------------------------------------- leads
  define({
    name: 'create_lead',
    description: 'Record the visitor as a lead so the team can follow up. Requires recorded consent. Collect only name, email and what is needed; include the qualification facts already known.',
    executionClass: 'conditional',
    consent: 'contact_follow_up',
    schema: z.object({
      name, email,
      company: z.string().trim().max(140).optional(),
      serviceInterest: z.string().trim().min(2).max(140),
      summary: z.string().trim().min(10).max(2000),
      qualification: qualificationSchema.default({}),
    }).strict(),
    async run(input, ctx) {
      const existing = await db.lead.findFirst({ where: { conversationId: ctx.conversationId, email: input.email } });
      const q = qualificationCompleteness(input.qualification);
      const hasBrief = (await db.projectBrief.count({ where: { conversationId: ctx.conversationId } })) > 0;
      const status = stageFor(q.completeness, hasBrief);
      const dup = existing ? null : await db.lead.findFirst({ where: { email: input.email, createdAt: { gt: new Date(Date.now() - 30 * 86_400_000) } }, select: { id: true } });
      const data = {
        name: input.name, email: input.email, company: input.company, serviceInterest: input.serviceInterest,
        summary: dup ? `${input.summary}\n\n[possible duplicate of lead ${dup.id}]` : input.summary,
        industry: input.qualification.industry, teamSize: input.qualification.teamSize, budget: input.qualification.budgetRange, timeline: input.qualification.timeline,
      };
      const lead = existing
        ? await db.lead.update({ where: { id: existing.id }, data })
        : await db.lead.create({ data: { ...data, type: 'concierge', source: 'concierge', status, conversationId: ctx.conversationId } });
      await db.leadQualification.create({ data: { leadId: lead.id, completeness: q.completeness, fields: input.qualification, missing: q.missing } });
      await audit(`visitor:${ctx.conversationId}`, existing ? 'lead.updated' : 'lead.created', lead.id, { email: redactEmail(input.email), completeness: q.completeness });
      // Once per lead: the model may call this again with more detail. The admin area always has the latest.
      const notified = existing ? {} : { teamNotifiedByEmail: await notifyTeamOfLead(ctx.conversationId, input) };
      return { status: 'ok', data: { leadId: lead.id, created: !existing, ...notified, stage: lead.status, completeness: q.completeness, stillUnknown: q.missing }, card: { type: 'lead', status: lead.status } };
    },
  }),
  define({
    name: 'update_lead',
    description: 'Update qualification facts or contact details of the lead created in this conversation. Requires recorded consent.',
    executionClass: 'conditional',
    consent: 'contact_follow_up',
    schema: z.object({
      company: z.string().trim().max(140).optional(),
      serviceInterest: z.string().trim().max(140).optional(),
      summary: z.string().trim().max(2000).optional(),
      qualification: qualificationSchema.optional(),
    }).strict(),
    async run(input, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' } });
      if (!lead) return { status: 'error', error: 'No lead exists in this conversation yet. Use create_lead first.' };
      const prior = await db.leadQualification.findFirst({ where: { leadId: lead.id }, orderBy: { createdAt: 'desc' } });
      const merged = { ...((prior?.fields as Record<string, unknown>) ?? {}), ...(input.qualification ?? {}) };
      const q = qualificationCompleteness(qualificationSchema.parse(merged));
      const hasBrief = (await db.projectBrief.count({ where: { conversationId: ctx.conversationId } })) > 0;
      const terminal = ['contacted', 'converted', 'closed'].includes(lead.status);
      const updated = await db.lead.update({
        where: { id: lead.id },
        data: { company: input.company ?? undefined, serviceInterest: input.serviceInterest ?? undefined, summary: input.summary ?? undefined, ...(terminal ? {} : { status: stageFor(q.completeness, hasBrief) }) },
      });
      await db.leadQualification.create({ data: { leadId: lead.id, completeness: q.completeness, fields: merged as object, missing: q.missing } });
      return { status: 'ok', data: { leadId: lead.id, stage: updated.status, completeness: q.completeness, stillUnknown: q.missing } };
    },
  }),
  define({
    name: 'retrieve_lead_status',
    description: 'Get the follow-up status of the lead created in this conversation (only this conversation).',
    executionClass: 'autonomous',
    schema: z.object({}).strict(),
    async run(_input, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' }, select: { status: true, followUpStatus: true, createdAt: true } });
      return { status: 'ok', data: lead ? { exists: true, stage: lead.status, followUp: lead.followUpStatus, since: lead.createdAt } : { exists: false } };
    },
  }),

  // ------------------------------------------------------------- scheduling
  define({
    name: 'check_availability',
    available: bookingAvailable,
    description: 'Look up consultation availability. Returns open slots (Google Calendar or Calendly API) or a scheduling link.',
    executionClass: 'autonomous',
    schema: z.object({}).strict(),
    async run() {
      const adapter = bookingAdapter();
      if (!adapter) return { status: 'error', error: 'Online scheduling is not configured. Offer the contact form at /contact or a human handoff instead.' };
      const a = await adapter.availability();
      if (a.mode === 'unavailable') return { status: 'error', error: a.reason };
      if (a.mode === 'link') return { status: 'ok', data: { mode: 'link', provider: a.provider, url: a.url }, card: { type: 'link', label: 'Choose a time', url: a.url } };
      return { status: 'ok', data: { mode: 'slots', provider: a.provider, timeZone: a.timeZone, slots: a.slots }, card: { type: 'slots', provider: a.provider, timeZone: a.timeZone, slots: a.slots, schedulingUrl: a.schedulingUrl } };
    },
  }),
  define({
    name: 'book_consultation',
    available: bookingAvailable,
    description: 'Request to book a consultation for the visitor. This does NOT book anything by itself: it asks the visitor to approve the exact booking in the interface. For Google Calendar pass the chosen slot start (ISO 8601) from check_availability.',
    executionClass: 'approval',
    consent: 'booking',
    schema: z.object({ name, email, topic: z.string().trim().min(3).max(250), start: z.string().datetime({ offset: true }).optional() }).strict(),
    summarize: (i, l) => (l === 'fr'
      ? `Réserver une consultation${i.start ? ` le ${new Date(i.start).toUTCString()}` : ''} pour ${i.name} <${i.email}> — sujet : ${i.topic}`
      : `Book a consultation${i.start ? ` on ${new Date(i.start).toUTCString()}` : ''} for ${i.name} <${i.email}> — topic: ${i.topic}`),
    async precheck(i) {
      const adapter = bookingAdapter();
      if (!adapter) return 'Online scheduling is not configured.';
      if (adapter.id === 'google' && !i.start) return 'Choose a slot first: call check_availability and pass its start time.';
      return null;
    },
    async run(i, ctx) {
      const adapter = bookingAdapter();
      if (!adapter) return { status: 'error', error: 'Online scheduling is not configured.' };
      const idempotencyKey = `${ctx.conversationId}:${i.email}:${i.start ?? 'link'}`;
      const prior = await db.booking.findUnique({ where: { idempotencyKey } });
      if (prior && prior.status !== 'cancelled') return { status: 'ok', data: { bookingId: prior.id, status: prior.status, start: prior.startsAt, link: prior.link, replayed: true } };
      try {
        const out = await adapter.book({ ...i, idempotencyKey });
        const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' } });
        const row = await db.booking.upsert({
          where: { idempotencyKey },
          create: {
            conversationId: ctx.conversationId, leadId: lead?.id, provider: out.provider, idempotencyKey,
            status: out.status, link: out.link,
            ...(out.status === 'confirmed' ? { externalId: out.externalId, startsAt: new Date(out.start), endsAt: new Date(out.end) } : {}),
          },
          update: { status: out.status, link: out.link },
        });
        return out.status === 'confirmed'
          ? { status: 'ok', data: { bookingId: row.id, status: 'confirmed', start: out.start, end: out.end, calendarInviteSent: out.attendeeInvited } }
          : { status: 'ok', data: { bookingId: row.id, status: 'handoff_link', link: out.link, note: 'Not booked yet: the visitor completes the booking on Calendly.' }, card: { type: 'link', label: ctx.locale === 'fr' ? 'Finaliser sur Calendly' : 'Finish booking on Calendly', url: out.link } };
      } catch (err) {
        return { status: 'error', error: err instanceof BookingError ? err.message : 'The booking service failed.' };
      }
    },
  }),
  define({
    name: 'cancel_consultation',
    available: bookingAvailable,
    description: 'Request cancellation of a consultation booked in this conversation. Requires the visitor\'s explicit approval in the interface.',
    executionClass: 'approval',
    schema: z.object({ bookingId: z.string().trim().min(10).max(40) }).strict(),
    summarize: (i, l) => (l === 'fr' ? `Annuler la consultation ${i.bookingId}` : `Cancel consultation ${i.bookingId}`),
    async precheck(i, ctx) {
      const b = await db.booking.findFirst({ where: { id: i.bookingId, conversationId: ctx.conversationId } });
      if (!b) return 'No booking with that id in this conversation.';
      if (b.status !== 'confirmed') return 'Only confirmed calendar bookings can be cancelled here.';
      return null;
    },
    async run(i, ctx) {
      const b = await db.booking.findFirst({ where: { id: i.bookingId, conversationId: ctx.conversationId } });
      if (!b || b.status !== 'confirmed' || !b.externalId) return { status: 'error', error: 'No confirmed booking with that id in this conversation.' };
      const adapter = bookingAdapter();
      if (!adapter || adapter.id !== b.provider) return { status: 'error', error: 'The booking provider is not available.' };
      try {
        await adapter.cancel(b.externalId);
      } catch (err) {
        return { status: 'error', error: err instanceof BookingError ? err.message : 'Cancellation failed.' };
      }
      await db.booking.update({ where: { id: b.id }, data: { status: 'cancelled' } });
      return { status: 'ok', data: { bookingId: b.id, status: 'cancelled' } };
    },
  }),

  // ------------------------------------------------------------- communication
  define({
    name: 'prepare_email',
    description: 'Draft an email (for example a recap of the conversation) and show it to the visitor. Drafting sends nothing.',
    executionClass: 'autonomous',
    schema: z.object({ subject: z.string().trim().min(3).max(150), body: z.string().trim().min(10).max(5000) }).strict(),
    async run(i) {
      return { status: 'ok', data: { drafted: true, sent: false }, card: { type: 'email_draft', subject: i.subject, body: i.body } };
    },
  }),
  define({
    name: 'send_email',
    available: isEmailConfigured,
    description: 'Send an email to the visitor\'s own address (the lead email in this conversation), e.g. a recap or the project brief. Requires the visitor\'s explicit approval in the interface. Cannot email anyone else.',
    executionClass: 'approval',
    schema: z.object({ subject: z.string().trim().min(3).max(150), body: z.string().trim().min(10).max(5000) }).strict(),
    summarize: (i, l) => (l === 'fr' ? `Envoyer l'e-mail « ${i.subject} » à votre adresse` : `Send the email "${i.subject}" to your address`),
    async precheck(_i, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId } });
      return lead ? null : 'No email address on record in this conversation. Create a lead (with consent) first.';
    },
    async run(i, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' } });
      if (!lead) return { status: 'error', error: 'No email address on record in this conversation.' };
      const result = await sendEmail({ to: lead.email, subject: i.subject, text: `${i.body}\n\n—\n${site.name} · ${absoluteUrl('/')}` });
      if (!result.success) return { status: 'error', error: result.skipped ? 'Email sending is not configured on this site.' : 'The email provider failed.' };
      return { status: 'ok', data: { sent: true, to: redactEmail(lead.email) } };
    },
  }),
  define({
    name: 'send_notification',
    available: () => isEmailConfigured() && Boolean(process.env.CONTACT_EMAIL_TO),
    description: 'Send an internal notification to the JABADY team about this conversation\'s lead (for example a qualified opportunity). Requires recorded consent and an existing lead.',
    executionClass: 'conditional',
    consent: 'contact_follow_up',
    schema: z.object({ subject: z.string().trim().min(3).max(150), message: z.string().trim().min(10).max(3000) }).strict(),
    async run(i, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' } });
      if (!lead) return { status: 'error', error: 'No lead in this conversation.' };
      const sent = await db.toolExecution.count({ where: { conversationId: ctx.conversationId, tool: 'send_notification', status: 'succeeded' } });
      if (sent >= 3) return { status: 'error', error: 'Notification limit reached for this conversation.' };
      const to = process.env.CONTACT_EMAIL_TO;
      if (!to) return { status: 'error', error: 'Team notifications are not configured.' };
      const r = await sendEmail({ to, subject: `[Jabady AI] ${i.subject}`, text: `${i.message}\n\nLead: ${lead.name} <${lead.email}> (${lead.status})\nAdmin: ${absoluteUrl(`/admin/conversations/${ctx.conversationId}`)}`, replyTo: lead.email });
      if (!r.success) return { status: 'error', error: r.skipped ? 'Email is not configured.' : 'The email provider failed.' };
      return { status: 'ok', data: { notified: true } };
    },
  }),
  define({
    name: 'request_human_handoff',
    description: 'Hand the conversation to a JABADY team member (complex, sensitive or explicitly requested). Requires recorded consent to share the conversation, and an email address to reply to: ask for it if the visitor has not given one. Include a concise summary.',
    executionClass: 'conditional',
    consent: 'handoff',
    schema: z.object({ reason: z.string().trim().min(3).max(300), summary: z.string().trim().min(10).max(2000), contactEmail: email.optional() }).strict(),
    async run(i, ctx) {
      const lead = await db.lead.findFirst({ where: { conversationId: ctx.conversationId }, orderBy: { createdAt: 'desc' }, select: { email: true } });
      const contact = i.contactEmail ?? lead?.email;
      if (!contact) return { status: 'error', error: 'Nothing was handed over: the team has no way to reply. Ask the visitor for an email address, then call this again with contactEmail. If they prefer not to give one, offer the contact form at /contact.' };
      await db.conversation.update({ where: { id: ctx.conversationId }, data: { status: 'handed_off', summary: i.summary } });
      const to = process.env.CONTACT_EMAIL_TO;
      const r = to
        ? await sendEmail({ to, subject: `[Jabady AI] Handoff requested: ${i.reason.slice(0, 80)}`, text: `${i.summary}\n\nContact: ${contact}\nConversation: ${absoluteUrl(`/admin/conversations/${ctx.conversationId}`)}`, replyTo: contact })
        : { success: false, skipped: true };
      await audit(`visitor:${ctx.conversationId}`, 'handoff.requested', ctx.conversationId, { notified: r.success });
      return {
        status: 'ok',
        data: { recorded: true, teamNotifiedByEmail: r.success, note: r.success ? 'The team was notified.' : 'Recorded in the admin queue; email notification is not configured, so say the team will see it in their queue, not that they were emailed.' },
        card: { type: 'handoff', status: 'requested' },
      };
    },
  }),
];

export const toolByName = new Map(tools.map((t) => [t.name, t]));

/** JSON Schemas for the model, derived from the zod schemas (single source of truth). */
export function toolSpecs(filter?: (t: ToolDef) => boolean) {
  return tools.filter(filter ?? (() => true)).map((t) => {
    const schema = z.toJSONSchema(t.schema, { io: 'input', unrepresentable: 'any' }) as Record<string, unknown>;
    delete schema.$schema;
    const classNote = t.executionClass === 'approval' ? ' [Requires the visitor\'s explicit approval in the UI before it runs.]' : t.executionClass === 'conditional' ? ' [Runs only if the visitor\'s consent is on record.]' : '';
    return { name: t.name, description: `${t.description}${classNote}`, inputSchema: schema };
  });
}

/** What a turn offers the model: only the tools whose integration is set up. */
export const availableToolSpecs = () => toolSpecs((t) => t.available?.() ?? true);

export function consentCard(purpose: ConsentPurpose, locale: ConciergeLocale, reason: string): Card {
  const c = consentText[purpose];
  return { type: 'consent', purpose, text: c[locale], version: c.version, reason };
}
