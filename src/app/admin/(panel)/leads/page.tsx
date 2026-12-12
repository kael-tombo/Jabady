import Link from 'next/link';
import { db } from '@/lib/db';
import { currentAdmin } from '@/concierge/admin-auth';
import { Panel, Table, fmtDate } from '@/components/concierge/admin/ui';
import { LeadStatusSelect } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

export default async function Leads() {
  const admin = await currentAdmin();
  const leads = await db.lead.findMany({
    where: { source: 'concierge' }, // not conversationId: that is cleared when the conversation is deleted or expires, the lead stays
    orderBy: { createdAt: 'desc' },
    take: 200,
    include: { qualifications: { orderBy: { createdAt: 'desc' }, take: 1 } },
  });
  return (
    <Panel title={`Concierge leads (${leads.length})`}>
      <Table
        head={['Created', 'Name', 'Email', 'Company', 'Interest', 'Completeness', 'Missing', 'Status', 'Follow-up', '']}
        rows={leads.map((l) => [
          fmtDate(l.createdAt), l.name, <a key="e" href={`mailto:${l.email}`} className="text-accent-ink hover:underline">{l.email}</a>, l.company ?? '—',
          l.serviceInterest ?? '—',
          l.qualifications[0] ? `${Math.round(l.qualifications[0].completeness * 100)}%` : '—',
          <span key="m" className="text-xs text-slate">{l.qualifications[0]?.missing.join(', ') || '—'}</span>,
          <LeadStatusSelect key="s" id={l.id} status={l.status} canEdit={admin?.role === 'admin'} />,
          l.followUpStatus,
          l.conversationId ? <Link key="c" href={`/admin/conversations/${l.conversationId}`} className="text-accent-ink hover:underline">conversation</Link> : '',
        ])}
        empty="No leads from the concierge yet. Leads are only created with the visitor's consent."
      />
    </Panel>
  );
}
