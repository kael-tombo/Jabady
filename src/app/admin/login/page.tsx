import { redirect } from 'next/navigation';
import { currentAdmin } from '@/concierge/admin-auth';
import { conciergeConfig } from '@/concierge/config';
import { LoginForm } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminLogin() {
  if (await currentAdmin()) redirect('/admin');
  const configured = Boolean(conciergeConfig().admin.sessionSecret && conciergeConfig().admin.users.length);
  return (
    <div className="mx-auto max-w-sm px-5 py-16">
      <p className="eyebrow">Jabady AI · Admin</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">Sign in</h1>
      {configured ? <LoginForm /> : (
        <p className="mt-4 text-sm text-slate">
          Admin access is not configured. Set <code className="font-mono">CONCIERGE_ADMIN_SESSION_SECRET</code> and{' '}
          <code className="font-mono">CONCIERGE_ADMIN_USERS</code> (see docs/concierge/deployment.md).
        </p>
      )}
    </div>
  );
}
