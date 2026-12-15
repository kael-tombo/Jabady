import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { Panel, Table, fmtDate, fmtUsd } from '@/components/concierge/admin/ui';

export const dynamic = 'force-dynamic';

export default async function ConversationDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await db.conversation.findUnique({
    where: { id },
    include: {
      messages: { orderBy: { createdAt: 'asc' } },
      agentRuns: { orderBy: { createdAt: 'asc' } },
      tools: { orderBy: { createdAt: 'asc' } },
      approvals: { orderBy: { createdAt: 'asc' } },
      consents: { orderBy: { createdAt: 'asc' } },
    },
  });
  if (!c) notFound();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Conversation</h1>
        <p className="mt-1 font-mono text-xs text-mist">{c.id} · {c.locale} · {c.status} · started {fmtDate(c.createdAt)} on {c.pagePath ?? '—'} · expires {fmtDate(c.expiresAt)}</p>
      </div>
      <Panel title={`Transcript (${c.messages.length})`}>
        <ol className="space-y-3">
          {c.messages.map((m) => (
            <li key={m.id} className={m.role === 'user' ? 'rounded-[4px] bg-paper p-3' : 'p-3'}>
              <p className="font-mono text-[0.68rem] uppercase tracking-wider text-mist">
                {m.role} · {fmtDate(m.createdAt)}{m.feedback ? ` · feedback ${m.feedback > 0 ? '+1' : '-1'}` : ''}{m.unanswered ? ' · unanswered' : ''}
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-graphite">{m.content}</p>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel title="Agent runs">
        <Table head={['When', 'Backend', 'Provider / model', 'Status', 'Steps', 'First token', 'Latency', 'Retrieval', 'Cost', 'Error']}
          rows={c.agentRuns.map((r) => [fmtDate(r.createdAt), r.backend, `${r.provider} / ${r.model}`, r.status, r.steps, r.firstTokenMs ? `${r.firstTokenMs} ms` : '—', r.latencyMs ? `${r.latencyMs} ms` : '—', r.retrievalScore?.toFixed(2) ?? '—', fmtUsd(r.costUsd), r.error ?? ''])} />
      </Panel>
      <Panel title="Tool executions">
        <Table head={['When', 'Tool', 'Class', 'Status', 'Duration', 'Error']}
          rows={c.tools.map((t) => [fmtDate(t.createdAt), <code key="t" className="font-mono text-xs">{t.tool}</code>, t.executionClass, t.status, `${t.durationMs} ms`, t.error ?? ''])} />
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Approvals">
          <Table head={['When', 'Tool', 'Status', 'Summary']} rows={c.approvals.map((a) => [fmtDate(a.createdAt), a.tool, a.status, a.summary])} />
        </Panel>
        <Panel title="Consents">
          <Table head={['When', 'Purpose', 'Granted', 'Version']} rows={c.consents.map((k) => [fmtDate(k.createdAt), k.purpose, k.granted ? 'yes' : 'no', k.textVersion])} />
        </Panel>
      </div>
    </div>
  );
}
