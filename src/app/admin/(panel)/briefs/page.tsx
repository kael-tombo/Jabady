import Link from 'next/link';
import { db } from '@/lib/db';
import { currentAdmin } from '@/concierge/admin-auth';
import { Panel, fmtDate } from '@/components/concierge/admin/ui';
import { MarkReviewed } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

export default async function Briefs() {
  const admin = await currentAdmin();
  const briefs = await db.projectBrief.findMany({ orderBy: { createdAt: 'desc' }, take: 100, include: { lead: { select: { name: true, email: true } } } });
  return (
    <Panel title={`Project briefs (${briefs.length})`}>
      {briefs.length ? (
        <ul className="space-y-4">
          {briefs.map((b) => (
            <li key={b.id} className="rounded-[4px] border border-line p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-ink">{b.title}</p>
                  <p className="text-xs text-slate">{fmtDate(b.createdAt)} · {b.lead ? `${b.lead.name} <${b.lead.email}>` : 'no lead'} · <Link href={`/admin/conversations/${b.conversationId}`} className="text-accent-ink hover:underline">conversation</Link></p>
                </div>
                <MarkReviewed id={b.id} status={b.status} canEdit={admin?.role === 'admin'} />
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-accent-ink">Brief</summary>
                <pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap rounded-[3px] bg-paper p-3 font-sans text-sm text-graphite">{b.markdown}</pre>
              </details>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-slate">No saved briefs yet.</p>}
    </Panel>
  );
}
