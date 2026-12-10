'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Turnstile from '@/components/jabady/Turnstile';
import {
  budgetRanges, projectTypes, timelines, validateContact, type ContactErrors, type ContactInput, type ProjectType, LIMITS,
} from '@/lib/contact-schema';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldBase =
  'mt-2 block w-full rounded-[3px] border bg-white px-3.5 py-3 text-[0.9375rem] text-ink placeholder:text-mist focus:border-accent-ink focus:outline-none focus:ring-1 focus:ring-accent-ink';

function Field({
  id, label, error, optional, children, hint,
}: { id: string; label: string; error?: string; optional?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label} {optional && <span className="font-normal text-mist">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-mist">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}

export default function ContactForm({ defaultProjectType }: { defaultProjectType?: ProjectType }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [serverError, setServerError] = useState('');
  const [token, setToken] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileEnabled = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const describedBy = (id: keyof ContactInput, hint = false) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError('');
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const check = validateContact(raw);
    if (!check.ok) {
      setErrors(check.errors);
      const first = Object.keys(check.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    if (turnstileEnabled && !token) {
      setServerError('Please wait for the verification check to complete, then submit again.');
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...check.data, website: raw.website, turnstileToken: token, source: 'contact-page' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fields) setErrors(json.fields);
        throw new Error(json.error || 'Something went wrong. Please try again.');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      // Focus moves here because the submit button that had it no longer exists.
      <div role="status" tabIndex={-1} ref={(el) => el?.focus()} className="rounded-[4px] border border-line bg-white p-8 outline-none sm:p-10">
        <CheckCircle2 aria-hidden className="size-8 text-success" />
        <h2 className="mt-5 text-h3">Thank you. Your message has been received.</h2>
        <p className="mt-3 leading-relaxed text-slate">
          We read every inquiry. If your project is a fit, we will reply to arrange a first conversation, usually within two business days.
        </p>
        <Link href="/insights" className="mt-6 inline-block text-sm font-medium text-accent-ink hover:underline">Read our engineering insights meanwhile</Link>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6 rounded-[4px] border border-line bg-white p-6 sm:p-10" aria-describedby="form-privacy">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required maxLength={LIMITS.name} aria-invalid={!!errors.name} aria-describedby={describedBy('name')} className={cn(fieldBase, errors.name ? 'border-danger' : 'border-line-strong')} />
        </Field>
        <Field id="email" label="Professional email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={LIMITS.email} aria-invalid={!!errors.email} aria-describedby={describedBy('email')} className={cn(fieldBase, errors.email ? 'border-danger' : 'border-line-strong')} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="company" label="Company or organization" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" required maxLength={LIMITS.company} aria-invalid={!!errors.company} aria-describedby={describedBy('company')} className={cn(fieldBase, errors.company ? 'border-danger' : 'border-line-strong')} />
        </Field>
        <Field id="projectType" label="Project type" error={errors.projectType}>
          <select id="projectType" name="projectType" required defaultValue={defaultProjectType ?? ''} aria-invalid={!!errors.projectType} aria-describedby={describedBy('projectType')} className={cn(fieldBase, errors.projectType ? 'border-danger' : 'border-line-strong')}>
            <option value="" disabled>Select…</option>
            {projectTypes.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
      </div>
      <Field id="challenge" label="Business challenge" error={errors.challenge} hint="What are you trying to achieve, and what makes it hard today?">
        <textarea id="challenge" name="challenge" rows={6} required minLength={LIMITS.challengeMin} maxLength={LIMITS.challenge} aria-invalid={!!errors.challenge} aria-describedby={describedBy('challenge', true)} className={cn(fieldBase, 'resize-y', errors.challenge ? 'border-danger' : 'border-line-strong')} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="timeline" label="Estimated timeline" error={errors.timeline}>
          <select id="timeline" name="timeline" required defaultValue="" aria-invalid={!!errors.timeline} aria-describedby={describedBy('timeline')} className={cn(fieldBase, errors.timeline ? 'border-danger' : 'border-line-strong')}>
            <option value="" disabled>Select…</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="budget" label="Budget range" optional error={errors.budget}>
          <select id="budget" name="budget" defaultValue="" aria-describedby={describedBy('budget')} className={cn(fieldBase, 'border-line-strong')}>
            <option value="">Select…</option>
            {budgetRanges.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Turnstile onVerify={setToken} onExpire={() => setToken('')} onError={() => setToken('')} />

      {serverError && <p role="alert" className="rounded-[3px] border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">{serverError}</p>}

      <div className="flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-privacy" className="max-w-md text-xs leading-relaxed text-slate">
          We use these details only to respond to your inquiry. We do not sell or share them. See our <Link href="/legal/privacy" className="underline hover:text-ink">privacy policy</Link>.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[3px] bg-ink px-7 font-medium text-white transition-colors hover:bg-ink-3 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
        </button>
      </div>
    </form>
  );
}
