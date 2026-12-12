'use client';

import { useState, useSyncExternalStore } from 'react';
import { Calendar, Check, Copy, Download, ExternalLink, Mail, ShieldCheck, UserRound, X } from 'lucide-react';
import Markdown from './Markdown';
import type { Card, Locale } from './client';
import { t } from './strings';

const box = 'rounded-[4px] border border-line bg-white p-3.5 text-[0.875rem] shadow-[0_1px_0_rgb(10_22_40/0.04)]';
const btn = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[3px] px-3 text-[0.8125rem] font-medium transition-colors disabled:opacity-50';
const primary = `${btn} bg-ink text-white hover:bg-ink-3`;
const secondary = `${btn} border border-line-strong text-ink hover:bg-paper-2`;

// --------------------------------------------------------------------- brief
export function ProjectBriefCard({ card, locale }: { card: Extract<Card, { type: 'brief' }>; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const download = () => {
    const url = URL.createObjectURL(new Blob([card.markdown], { type: 'text/markdown' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${card.title.replace(/[^\w-]+/g, '-').toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className={box}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow !text-[0.65rem]">{t(locale, 'briefLabel')}{card.saved ? ` · ${t(locale, 'saved')}` : ''}</p>
          <p className="mt-1 font-semibold text-ink">{card.title}</p>
        </div>
      </div>
      <p className="mt-2 text-[0.8rem] text-slate">{t(locale, 'briefNote')}</p>
      {open && <div className="mt-3 max-h-72 overflow-y-auto border-t border-line pt-3 text-[0.8125rem] leading-relaxed"><Markdown text={card.markdown} /></div>}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={secondary} onClick={() => setOpen((v) => !v)} aria-expanded={open}>{open ? t(locale, 'hide') : t(locale, 'view')}</button>
        <button type="button" className={secondary} onClick={async () => { await navigator.clipboard.writeText(card.markdown); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}{copied ? t(locale, 'copied') : t(locale, 'copy')}
        </button>
        <button type="button" className={secondary} onClick={download}><Download size={14} aria-hidden />.md</button>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------- approval
const subscribeClock = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};

export function ApprovalDialog({ card, locale, onDecide }: {
  card: Extract<Card, { type: 'approval' }>;
  locale: Locale;
  onDecide: (decision: 'approve' | 'reject') => Promise<void>;
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'approved' | 'rejected' | 'error'>('idle');
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(!card.consent);
  const expired = useSyncExternalStore(subscribeClock, () => Date.parse(card.expiresAt) < Date.now(), () => false);
  const decide = async (d: 'approve' | 'reject') => {
    setState('busy');
    try {
      await onDecide(d);
      setState(d === 'approve' ? 'approved' : 'rejected');
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setState('error');
    }
  };
  const params = Object.entries(card.params).filter(([, v]) => v !== undefined && v !== '');
  return (
    <div className={`${box} border-accent-ink/40`} role="group" aria-label={t(locale, 'approvalTitle')}>
      <p className="flex items-center gap-1.5 font-semibold text-ink"><ShieldCheck size={16} className="text-accent-ink" aria-hidden />{t(locale, 'approvalTitle')}</p>
      <p className="mt-1.5 text-graphite">{card.summary}</p>
      {params.length > 0 && (
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-[3px] bg-paper p-2.5 text-[0.78rem]">
          {params.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-mono text-mist">{k}</dt>
              <dd className="break-words text-graphite">{k === 'start' && typeof v === 'string' ? new Date(v).toLocaleString(locale) : String(v)}</dd>
            </div>
          ))}
        </dl>
      )}
      {card.consent && state === 'idle' && !expired && (
        <label className="mt-2.5 flex items-start gap-2 text-[0.8rem] text-slate">
          <input type="checkbox" className="mt-0.5 size-4 accent-[var(--color-accent-ink)]" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span>{card.consent.text}</span>
        </label>
      )}
      {state === 'approved' && <p className="mt-2.5 text-success">{t(locale, 'approvedNote')}</p>}
      {state === 'rejected' && <p className="mt-2.5 text-slate">{t(locale, 'rejectedNote')}</p>}
      {state === 'error' && <p className="mt-2.5 text-danger" role="alert">{error}</p>}
      {expired && state === 'idle' && <p className="mt-2.5 text-slate">{t(locale, 'expired')}</p>}
      {(state === 'idle' || state === 'busy') && !expired && (
        <div className="mt-3 flex gap-2">
          <button type="button" className={primary} disabled={!agreed || state === 'busy'} onClick={() => decide('approve')}>
            <Check size={14} aria-hidden />{t(locale, 'approve')}
          </button>
          <button type="button" className={secondary} disabled={state === 'busy'} onClick={() => decide('reject')}><X size={14} aria-hidden />{t(locale, 'decline')}</button>
        </div>
      )}
      <p className="mt-2 text-[0.72rem] text-mist">{t(locale, 'approvalFootnote')}</p>
    </div>
  );
}

// --------------------------------------------------------------------- consent (privacy notice)
export function ConsentCard({ card, locale, onDecide }: {
  card: Extract<Card, { type: 'consent' }>;
  locale: Locale;
  onDecide: (granted: boolean) => Promise<void>;
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'granted' | 'declined'>('idle');
  const decide = async (granted: boolean) => {
    setState('busy');
    try {
      await onDecide(granted);
      setState(granted ? 'granted' : 'declined');
    } catch {
      setState('idle');
    }
  };
  return (
    <div className={box} role="group" aria-label={t(locale, 'consentTitle')}>
      <p className="flex items-center gap-1.5 font-semibold text-ink"><ShieldCheck size={16} className="text-accent-ink" aria-hidden />{t(locale, 'consentTitle')}</p>
      <p className="mt-1.5 text-graphite">{card.text}</p>
      <a href="/legal/privacy" className="mt-1 inline-block text-[0.78rem] text-accent-ink underline underline-offset-2">{t(locale, 'privacy')}</a>
      {state === 'granted' && <p className="mt-2 text-success">{t(locale, 'consentGiven')}</p>}
      {state === 'declined' && <p className="mt-2 text-slate">{t(locale, 'consentDeclined')}</p>}
      {(state === 'idle' || state === 'busy') && (
        <div className="mt-3 flex gap-2">
          <button type="button" className={primary} disabled={state === 'busy'} onClick={() => decide(true)}>{t(locale, 'accept')}</button>
          <button type="button" className={secondary} disabled={state === 'busy'} onClick={() => decide(false)}>{t(locale, 'noThanks')}</button>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------------------------- slots
export function SlotPicker({ card, locale, onPick }: { card: Extract<Card, { type: 'slots' }>; locale: Locale; onPick: (start: string, label: string) => void }) {
  const fmt = (iso: string) => new Date(iso).toLocaleString(locale, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  return (
    <div className={box}>
      <p className="flex items-center gap-1.5 font-semibold text-ink"><Calendar size={16} className="text-accent-ink" aria-hidden />{t(locale, 'slotsTitle')}</p>
      <p className="mt-1 text-[0.78rem] text-slate">{t(locale, 'slotsNote')}</p>
      {card.slots.length ? (
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {card.slots.slice(0, 8).map((s) => (
            <button key={s.start} type="button" className={`${secondary} justify-start`} onClick={() => onPick(s.start, fmt(s.start))}>{fmt(s.start)}</button>
          ))}
        </div>
      ) : <p className="mt-2 text-slate">{t(locale, 'noSlots')}</p>}
      {card.schedulingUrl && <a href={card.schedulingUrl} target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-flex items-center gap-1 text-[0.8rem] text-accent-ink underline underline-offset-2">{t(locale, 'moreTimes')}<ExternalLink size={12} aria-hidden /></a>}
    </div>
  );
}

// --------------------------------------------------------------------- misc cards
export function LinkCard({ card }: { card: Extract<Card, { type: 'link' }> }) {
  const safe = /^https:\/\//.test(card.url);
  if (!safe) return null;
  return (
    <a href={card.url} target="_blank" rel="noopener noreferrer" className={`${primary} w-fit`}>
      <Calendar size={14} aria-hidden />{card.label}<ExternalLink size={12} aria-hidden />
    </a>
  );
}

export function HumanHandoff({ locale }: { locale: Locale }) {
  return (
    <div className={`${box} flex items-start gap-2.5`}>
      <UserRound size={18} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden />
      <div>
        <p className="font-semibold text-ink">{t(locale, 'handoffTitle')}</p>
        <p className="mt-0.5 text-slate">{t(locale, 'handoffNote')}</p>
      </div>
    </div>
  );
}

export function EmailDraft({ card, locale }: { card: Extract<Card, { type: 'email_draft' }>; locale: Locale }) {
  return (
    <div className={box}>
      <p className="flex items-center gap-1.5 font-semibold text-ink"><Mail size={16} className="text-accent-ink" aria-hidden />{t(locale, 'draftTitle')}</p>
      <p className="mt-1.5 text-[0.8rem]"><span className="text-mist">{t(locale, 'subject')}:</span> {card.subject}</p>
      <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-[3px] bg-paper p-2.5 font-sans text-[0.8rem] text-graphite">{card.body}</pre>
      <p className="mt-1.5 text-[0.72rem] text-mist">{t(locale, 'draftNote')}</p>
    </div>
  );
}

// --------------------------------------------------------------------- lead qualification form
export function LeadQualification({ locale, need = '', onSubmit, onCancel }: {
  locale: Locale;
  /** What the visitor already wrote in the chat, so they do not type it twice. They can edit it. */
  need?: string;
  onSubmit: (v: { name: string; email: string; company?: string; serviceInterest: string; summary: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return (
    <form
      className={`${box} space-y-2.5`}
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        setError('');
        try {
          await onSubmit({
            name: String(f.get('name') ?? ''), email: String(f.get('email') ?? ''), company: String(f.get('company') ?? '') || undefined,
            serviceInterest: String(f.get('need') ?? '').slice(0, 140) || 'General enquiry', summary: String(f.get('need') ?? ''),
          });
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="font-semibold text-ink">{t(locale, 'leadTitle')}</p>
      <p className="text-[0.78rem] text-slate">{t(locale, 'leadNote')}</p>
      {(['name', 'email', 'company'] as const).map((n) => (
        <label key={n} className="block">
          <span className="text-[0.75rem] font-medium text-graphite">{t(locale, n)}{n !== 'company' && ' *'}</span>
          <input name={n} type={n === 'email' ? 'email' : 'text'} required={n !== 'company'} maxLength={n === 'email' ? 200 : 120} autoComplete={n === 'company' ? 'organization' : n}
            className="mt-0.5 block w-full rounded-[3px] border border-line-strong bg-white px-2.5 py-1.5 text-[0.875rem] focus:border-accent-ink focus:outline-none" />
        </label>
      ))}
      <label className="block">
        <span className="text-[0.75rem] font-medium text-graphite">{t(locale, 'need')} *</span>
        <textarea name="need" defaultValue={need} required minLength={10} maxLength={2000} rows={3} className="mt-0.5 block w-full resize-none rounded-[3px] border border-line-strong bg-white px-2.5 py-1.5 text-[0.875rem] focus:border-accent-ink focus:outline-none" />
      </label>
      <label className="flex items-start gap-2 text-[0.78rem] text-slate">
        <input type="checkbox" required className="mt-0.5 size-4 accent-[var(--color-accent-ink)]" />
        <span>{t(locale, 'leadConsent')}</span>
      </label>
      {error && <p className="text-[0.8rem] text-danger" role="alert">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className={primary} disabled={busy}>{t(locale, 'send')}</button>
        <button type="button" className={secondary} onClick={onCancel}>{t(locale, 'cancel')}</button>
      </div>
    </form>
  );
}
