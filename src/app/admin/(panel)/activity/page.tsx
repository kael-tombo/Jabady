import Link from 'next/link';
import { db } from '@/lib/db';
import { Panel, Table, fmtDate } from '@/components/concierge/admin/ui';

export const dynamic = 'force-dynamic';

export default async function Activity() {
  const [tools, toolStats, approvals, bookings, audits] = await Promise.all([
    db.toolExecution.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
    db.toolExecution.groupBy({ by: ['tool', 'status'], _count: true, _avg: { durationMs: true } }),
    db.approvalRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 30 }),
    db.booking.findMany({ orderBy: { createdAt: 'desc' }, take: 30 }),
    db.auditLog.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
  ]);
  return (
    <div className="space-y-6">
      <Panel title="Tool usage">
        <Table head={['Tool', 'Status', 'Count', 'Avg duration']}
          rows={toolStats.sort((a, b) => b._count - a._count).map((s) => [<code key="t" className="font-mono text-xs">{s.tool}</code>, s.status, s._count, `${Math.round(s._avg.durationMs ?? 0)} ms`])} />
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Approval requests">
          <Table head={['When', 'Tool', 'Status', 'Summary']}
            rows={approvals.map((a) => [fmtDate(a.createdAt), a.tool, a.status, <Link key="s" href={`/admin/conversations/${a.conversationId}`} className="hover:underline">{a.summary.slice(0, 90)}</Link>])} />
        </Panel>
        <Panel title="Bookings">
          <Table head={['When', 'Provider', 'Status', 'Starts']}
            rows={bookings.map((b) => [fmtDate(b.createdAt), b.provider, b.status, fmtDate(b.startsAt)])}
            empty="No bookings. Calendly hand-offs are recorded as handoff_link, not as confirmed bookings." />
        </Panel>
      </div>
      <Panel title="Recent tool executions">
        <Table head={['When', 'Tool', 'Class', 'Status', 'Duration', 'Error']}
          rows={tools.map((t) => [fmtDate(t.createdAt), <Link key="t" href={`/admin/conversations/${t.conversationId}`} className="font-mono text-xs text-accent-ink hover:underline">{t.tool}</Link>, t.executionClass, t.status, `${t.durationMs} ms`, t.error ?? ''])} />
      </Panel>
      <Panel title="Audit log">
        <Table head={['When', 'Actor', 'Action', 'Target']}
          rows={audits.map((a) => [fmtDate(a.createdAt), <span key="a" className="font-mono text-xs">{a.actor.startsWith('visitor:') ? 'visitor' : a.actor}</span>, a.action, <span key="t" className="font-mono text-xs">{a.target ?? ''}</span>])} />
      </Panel>
    </div>
  );
}
