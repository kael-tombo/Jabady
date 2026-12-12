import Link from 'next/link';
import { currentAdmin } from '@/concierge/admin-auth';
import { openHandoffs } from '@/concierge/repo';
import { Panel, fmtDate } from '@/components/concierge/admin/ui';
import { MarkHandled } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

/** Visitors who asked for a person and agreed to be contacted, longest wait first. */
export default async function Handoffs() {
  const admin = await currentAdmin();
  const handoffs = await openHandoffs();
  return (
    <Panel title={`Waiting for a person (${handoffs.length})`}>
      {handoffs.length === 0 && <p className="text-sm text-slate">Nobody is waiting. Visitors who ask for a person in the chat appear here.</p>}
      <ul className="divide-y divide-line">
        {handoffs.map((h) => (
          <li key={h.conversationId} className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div className="min-w-0 max-w-3xl flex-1">
              <p className="text-sm font-semibold text-ink">{h.reason}</p>
              <p className="mt-0.5 text-xs text-slate">
                {h.contact ? <a href={`mailto:${h.contact}`} className="text-accent-ink hover:underline">{h.contact}</a> : 'No contact details'}
                {' · '}{h.locale === 'fr' ? 'French' : 'English'} · asked {fmtDate(h.requestedAt)} UTC ·{' '}
                <Link href={`/admin/conversations/${h.conversationId}`} className="text-accent-ink hover:underline">conversation</Link>
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-graphite">{h.summary}</p>
            </div>
            {admin?.role === 'admin' && <MarkHandled id={h.conversationId} />}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
