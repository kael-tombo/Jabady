import Link from 'next/link';
import { db } from '@/lib/db';
import { providerChain } from '@/concierge/llm';
import { conciergeConfig } from '@/concierge/config';
import { Panel, Stat, Table, fmtDate, fmtUsd, pct } from '@/components/concierge/admin/ui';

export const dynamic = 'force-dynamic';

const DAYS = 30;

export default async function AdminOverview() {
  const since = new Date(Date.now() - DAYS * 86_400_000);
  // Finished runs whose cost is unknown (no price for the model): the cost total excludes them and says so.
  const unknownCostRuns = await db.agentRun.count({ where: { createdAt: { gte: since }, finishedAt: { not: null }, costUsd: null } });
  const [conversations, handedOff, messages, leads, qualified, briefs, bookings, runs, runAgg, failedRuns, feedback, unanswered, byProvider, recent, pendingApprovals] = await Promise.all([
    db.conversation.count({ where: { createdAt: { gte: since } } }),
    db.conversation.count({ where: { status: 'handed_off' } }),
    db.message.count({ where: { createdAt: { gte: since }, role: 'user' } }),
    db.lead.count({ where: { createdAt: { gte: since }, conversationId: { not: null } } }),
    db.lead.count({ where: { createdAt: { gte: since }, conversationId: { not: null }, status: { in: ['qualified', 'contacted', 'converted'] } } }),
    db.projectBrief.count({ where: { createdAt: { gte: since } } }),
    db.booking.groupBy({ by: ['status'], where: { createdAt: { gte: since } }, _count: true }),
    db.agentRun.count({ where: { createdAt: { gte: since } } }),
    db.agentRun.aggregate({ where: { createdAt: { gte: since }, status: 'succeeded' }, _avg: { firstTokenMs: true, latencyMs: true, retrievalScore: true }, _sum: { costUsd: true, inputTokens: true, outputTokens: true } }),
    db.agentRun.count({ where: { createdAt: { gte: since }, status: 'failed' } }),
    db.message.groupBy({ by: ['feedback'], where: { createdAt: { gte: since }, feedback: { not: null } }, _count: true }),
    db.message.findMany({ where: { createdAt: { gte: since }, unanswered: true }, orderBy: { createdAt: 'desc' }, take: 12, select: { id: true, conversationId: true, createdAt: true } }),
    db.agentRun.groupBy({ by: ['provider', 'model'], where: { createdAt: { gte: since } }, _count: true, _sum: { costUsd: true, inputTokens: true, outputTokens: true } }),
    db.conversation.findMany({ orderBy: { lastActivityAt: 'desc' }, take: 10, select: { id: true, locale: true, status: true, pagePath: true, messageCount: true, lastActivityAt: true } }),
    db.approvalRequest.count({ where: { status: 'pending', expiresAt: { gt: new Date() } } }),
  ]);

  // The question that preceded each unanswered reply.
  const questions = await Promise.all(unanswered.map((m) =>
    db.message.findFirst({ where: { conversationId: m.conversationId, role: 'user', createdAt: { lte: m.createdAt } }, orderBy: { createdAt: 'desc' }, select: { content: true } })));

  const up = feedback.find((f) => f.feedback === 1)?._count ?? 0;
  const down = feedback.find((f) => f.feedback === -1)?._count ?? 0;
  const confirmed = bookings.find((b) => b.status === 'confirmed')?._count ?? 0;
  const handoffLinks = bookings.find((b) => b.status === 'handoff_link')?._count ?? 0;
  const chain = providerChain();
  const cfg = conciergeConfig();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-semibold text-ink">Last {DAYS} days</h1>
        <p className="text-sm text-slate">
          Widget {cfg.enabled ? 'enabled' : 'disabled'} · LLM configured: {chain.map((p) => `${p.id}/${p.model}`).join(' → ') || <strong className="text-danger">none (the assistant answers with an unavailable message)</strong>}
          {' · '}Embeddings: {cfg.embeddings.provider === 'none' ? <strong className="text-danger">not configured (lexical retrieval only)</strong> : cfg.embeddings.model}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Conversations" value={conversations} note={`${messages} visitor messages`} />
        <Stat label="Leads" value={leads} note={`${qualified} qualified (${pct(qualified, leads)})`} />
        <Stat label="Lead conversion" value={pct(leads, conversations)} note="conversations → lead" />
        <Stat label="Waiting for a person" value={handedOff} note="see Handoffs" />
        <Stat label="Project briefs" value={briefs} />
        <Stat label="Bookings" value={confirmed} note={`${handoffLinks} Calendly link handoffs`} />
        <Stat label="Feedback" value={`${up} / ${down}`} note="helpful / not helpful" />
        <Stat label="Pending approvals" value={pendingApprovals} />
        <Stat label="Agent runs" value={runs} note={`${failedRuns} failed (${pct(failedRuns, runs)})`} />
        <Stat label="First token" value={runAgg._avg.firstTokenMs ? `${Math.round(runAgg._avg.firstTokenMs)} ms` : '—'} note="average" />
        <Stat label="Latency" value={runAgg._avg.latencyMs ? `${(runAgg._avg.latencyMs / 1000).toFixed(1)} s` : '—'} note="average full answer" />
        <Stat label="Estimated cost" value={fmtUsd(runAgg._sum.costUsd ?? 0)} note={`${((runAgg._sum.inputTokens ?? 0) / 1000).toFixed(1)}k in · ${((runAgg._sum.outputTokens ?? 0) / 1000).toFixed(1)}k out${unknownCostRuns ? ` · excludes ${unknownCostRuns} run(s) with unknown cost` : ''}`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Unanswered questions">
          <Table
            head={['When', 'Question']}
            rows={unanswered.map((m, i) => [fmtDate(m.createdAt), <Link key={m.id} href={`/admin/conversations/${m.conversationId}`} className="text-accent-ink hover:underline">{(questions[i]?.content ?? '(deleted)').slice(0, 140)}</Link>])}
            empty="No unanswered questions. Questions the assistant could not answer from verified content appear here."
          />
        </Panel>
        <Panel title="Cost by provider and model">
          <Table
            head={['Provider', 'Model', 'Runs', 'Tokens in/out', 'Cost']}
            rows={byProvider.map((p) => [p.provider, <code key="m" className="font-mono text-xs">{p.model}</code>, p._count, `${p._sum.inputTokens ?? 0} / ${p._sum.outputTokens ?? 0}`, fmtUsd(p._sum.costUsd ?? 0)])}
            empty="No runs yet."
          />
          <p className="mt-3 text-xs text-mist">Estimates from published per-token prices in src/concierge/config.ts; a model billed by subscription (Claude Code, OpenCode Go) has no price per call, so its runs count as unknown cost.</p>
        </Panel>
      </div>

      <Panel title="Recent conversations">
        <Table
          head={['Last activity', 'Locale', 'Page', 'Messages', 'Status']}
          rows={recent.map((c) => [
            <Link key={c.id} href={`/admin/conversations/${c.id}`} className="text-accent-ink hover:underline">{fmtDate(c.lastActivityAt)}</Link>,
            c.locale, c.pagePath ?? '—', c.messageCount, c.status,
          ])}
        />
      </Panel>
    </div>
  );
}
