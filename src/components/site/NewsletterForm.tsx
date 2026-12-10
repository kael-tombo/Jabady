'use client';

import { useState, type FormEvent } from 'react';

export default function NewsletterForm({
  source = 'footer',
  label = 'Engineering notes, occasionally. No spam.',
}: { source?: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), website: form.get('website'), source }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Subscription failed.');
      setState('done');
      setMessage(json.message || 'You are subscribed.');
    } catch (err) {
      setState('error');
      setMessage(err instanceof Error ? err.message : 'Subscription failed.');
    }
  }

  if (state === 'done') {
    // Focus moves here because the form that had it no longer exists.
    return <p role="status" tabIndex={-1} ref={(el) => el?.focus()} className="text-sm text-white/80 outline-none">{message}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md" noValidate={false}>
      <label htmlFor={`nl-${source}`} className="mb-2 block text-sm text-white/70">{label}</label>
      <div className="flex gap-2">
        <input
          id={`nl-${source}`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="min-h-11 w-full rounded-[3px] border border-white/20 bg-white/5 px-3 text-sm text-white placeholder:text-white/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
        />
        {/* Honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="min-h-11 shrink-0 rounded-[3px] border border-white/25 px-4 text-sm font-medium text-white transition-colors hover:border-white disabled:opacity-60"
        >
          {state === 'loading' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      {state === 'error' && <p role="alert" className="mt-2 text-sm text-[#ffb4a8]">{message}</p>}
    </form>
  );
}
