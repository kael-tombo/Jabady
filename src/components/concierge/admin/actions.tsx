'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const btn = 'inline-flex min-h-9 items-center rounded-[3px] px-3 text-sm font-medium disabled:opacity-50';

async function post(path: string, body?: unknown) {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body ?? {}) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message ?? `Request failed (${res.status})`);
  return data;
}

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mt-6 space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        setError('');
        try {
          await post('/api/v1/admin/login', { email: f.get('email'), password: f.get('password') });
          router.replace('/admin');
          router.refresh();
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      {(['email', 'password'] as const).map((n) => (
        <label key={n} className="block text-sm">
          <span className="font-medium capitalize text-graphite">{n}</span>
          <input name={n} type={n} required autoComplete={n === 'email' ? 'username' : 'current-password'}
            className="mt-1 block w-full rounded-[3px] border border-line-strong bg-white px-3 py-2 focus:border-accent-ink focus:outline-none" />
        </label>
      ))}
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button type="submit" disabled={busy} className={`${btn} bg-ink text-white hover:bg-ink-3`}>Sign in</button>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  return (
    <button type="button" className={`${btn} border border-line-strong text-ink hover:bg-paper-2`} onClick={async () => { await post('/api/v1/admin/logout'); router.replace('/admin/login'); router.refresh(); }}>
      Sign out
    </button>
  );
}

const LEAD_STATUSES = ['new', 'discovering', 'qualified', 'review_required', 'contacted', 'converted', 'closed'] as const;

export function LeadStatusSelect({ id, status, canEdit }: { id: string; status: string; canEdit: boolean }) {
  const [value, setValue] = useState(status);
  const [error, setError] = useState('');
  if (!canEdit) return <span className="font-mono text-xs">{status}</span>;
  return (
    <span>
      <select
        aria-label="Lead status" value={value}
        className="rounded-[3px] border border-line-strong bg-white px-2 py-1 text-xs"
        onChange={async (e) => {
          const next = e.target.value;
          const prev = value;
          setValue(next);
          try {
            await post(`/api/v1/admin/leads/${id}`, { status: next });
            setError('');
          } catch (err) {
            setValue(prev);
            setError(err instanceof Error ? err.message : String(err));
          }
        }}
      >
        {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      {error && <span role="alert" className="ml-2 text-xs text-danger">{error}</span>}
    </span>
  );
}

export function MarkReviewed({ id, status, canEdit }: { id: string; status: string; canEdit: boolean }) {
  const [value, setValue] = useState(status);
  if (value === 'reviewed' || !canEdit) return <span className="font-mono text-xs">{value}</span>;
  return (
    <button type="button" className={`${btn} min-h-7 border border-line-strong text-xs hover:bg-paper-2`} onClick={async () => { await post(`/api/v1/admin/briefs/${id}`, { status: 'reviewed' }); setValue('reviewed'); }}>
      Mark reviewed
    </button>
  );
}

export function MarkHandled({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return (
    <span>
      <button type="button" disabled={busy} className={`${btn} border border-line-strong text-ink hover:bg-paper-2`} onClick={async () => {
        setBusy(true);
        try {
          await post(`/api/v1/admin/handoffs/${id}`);
          router.refresh();
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
          setBusy(false);
        }
      }}>
        Mark as handled
      </button>
      {error && <span role="alert" className="ml-2 text-xs text-danger">{error}</span>}
    </span>
  );
}

export function SyncKnowledgeButton({ canEdit }: { canEdit: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<{ busy: boolean; result?: string; error?: string }>({ busy: false });
  if (!canEdit) return null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" disabled={state.busy} className={`${btn} bg-ink text-white hover:bg-ink-3`} onClick={async () => {
        setState({ busy: true });
        try {
          const r = await post('/api/v1/admin/knowledge/sync');
          setState({ busy: false, result: `${r.documents} documents · ${r.created} new · ${r.updated} updated · ${r.removed} removed · ${r.embedded} embedded${r.embeddingError ? ` · embedding error: ${r.embeddingError}` : ''}` });
          router.refresh();
        } catch (err) {
          setState({ busy: false, error: err instanceof Error ? err.message : String(err) });
        }
      }}>
        {state.busy ? 'Syncing…' : 'Sync knowledge now'}
      </button>
      {state.result && <span className="text-sm text-success">{state.result}</span>}
      {state.error && <span role="alert" className="text-sm text-danger">{state.error}</span>}
    </div>
  );
}
