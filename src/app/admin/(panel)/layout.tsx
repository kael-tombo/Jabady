import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { db } from '@/lib/db';
import { currentAdmin } from '@/concierge/admin-auth';
import { LogoutButton } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

const nav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/handoffs', label: 'Handoffs' },
  { href: '/admin/leads', label: 'Leads' },
  { href: '/admin/briefs', label: 'Briefs' },
  { href: '/admin/activity', label: 'Activity' },
  { href: '/admin/knowledge', label: 'Knowledge' },
];

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await currentAdmin();
  if (!admin) redirect('/admin/login');
  const waiting = await db.conversation.count({ where: { status: 'handed_off' } });
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="eyebrow">Jabady AI · Admin</p>
          <nav aria-label="Admin" className="mt-3 flex flex-wrap gap-1">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-[3px] px-3 py-1.5 text-sm text-graphite hover:bg-paper-2">{n.label}{n.href === '/admin/handoffs' && waiting > 0 ? ` (${waiting})` : ''}</Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate">
          <span>{admin.email} · <span className="font-mono text-xs uppercase">{admin.role}</span></span>
          <LogoutButton />
        </div>
      </div>
      <div className="pt-8">{children}</div>
    </div>
  );
}
