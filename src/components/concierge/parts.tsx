'use client';

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowDown, ArrowUp, Check, Copy, RefreshCw, Square, ThumbsDown, ThumbsUp } from 'lucide-react';
import type { Starter } from '@/concierge/i18n';
import Markdown from './Markdown';
import { ApprovalDialog, ConsentCard, EmailDraft, HumanHandoff, LeadQualification, LinkCard, ProjectBriefCard, SlotPicker } from './cards';
import { api, type Card, type ChatMessage, type Locale, type Session, type Source } from './client';
import { t } from './strings';
import type { Chat } from './useChat';

/** Message parts shared by the corner panel and the full page. `large` is the full page. */

export function StreamingIndicator({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8rem] text-slate">
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 motion-safe:animate-pulse rounded-full bg-accent-ink" style={{ animationDelay: `${i * 160}ms` }} />)}
      </span>
      {label}
    </span>
  );
}

function SourceReferences({ sources, locale }: { sources: Source[]; locale: Locale }) {
  // Several citations can point at one page: list the page once, with all its numbers.
  const pages = [...new Set(sources.map((s) => s.url))].map((url) => sources.filter((s) => s.url === url));
  return (
    <div className="mt-2.5 border-t border-line pt-2">
      <p className="font-mono text-[0.65rem] uppercase tracking-wider text-mist">{t(locale, 'sources')}</p>
      <ol className="mt-1 space-y-0.5">
        {pages.map((refs) => (
          <li key={refs[0].url} className="flex gap-1.5 text-[0.75rem]">
            <span className="shrink-0 font-mono text-mist">{refs.map((s) => `[${s.ref}]`).join('')}</span>
            {refs[0].url.startsWith('/')
              ? <a href={refs[0].url} className="truncate text-accent-ink underline-offset-2 hover:underline">{refs[0].title}</a>
              : <span className="min-w-0 break-words text-slate" title={refs[0].url}>{refs[0].title} ({t(locale, 'privateArchive')})</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function MessageActions({ message, locale, session, onRepeat }: { message: ChatMessage; locale: Locale; session: Session | null; onRepeat?: () => void }) {
  const [copied, setCopied] = useState(false);
  const [rated, setRated] = useState<number | null>(message.feedback ?? null);
  const icon = 'grid size-8 place-items-center rounded text-mist hover:bg-paper-2 hover:text-ink';
  const rate = async (v: 1 | -1) => {
    if (!session || message.id.startsWith('local-')) return;
    setRated(v);
    await api.feedback(session, message.id, v).catch(() => setRated(null));
  };
  return (
    <div className="mt-1 flex items-center gap-0.5">
      <button type="button" className={icon} aria-label={copied ? t(locale, 'copied') : t(locale, 'copy')} onClick={async () => { await navigator.clipboard.writeText(message.content); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      </button>
      <button type="button" className={`${icon} ${rated === 1 ? 'text-success' : ''}`} aria-label={t(locale, 'helpful')} aria-pressed={rated === 1} onClick={() => rate(1)}><ThumbsUp size={14} aria-hidden /></button>
      <button type="button" className={`${icon} ${rated === -1 ? 'text-danger' : ''}`} aria-label={t(locale, 'notHelpful')} aria-pressed={rated === -1} onClick={() => rate(-1)}><ThumbsDown size={14} aria-hidden /></button>
      {onRepeat && <button type="button" className={icon} aria-label={t(locale, 'regenerate')} title={t(locale, 'regenerate')} onClick={onRepeat}><RefreshCw size={14} aria-hidden /></button>}
      {rated !== null && <span className="ml-1 text-[0.7rem] text-mist" role="status">{t(locale, 'thanks')}</span>}
    </div>
  );
}

/** What a visitor can still do when the AI could not answer: matching pages, the team, another try. */
function FailedTurn({ message, locale, onRetry, onTeam }: { message: ChatMessage; locale: Locale; onRetry?: () => void; onTeam?: () => void }) {
  const button = 'rounded-[3px] px-3 py-1.5 text-[0.8rem] font-medium transition-colors';
  return (
    <div className="mt-2.5 space-y-2.5">
      {message.pages && message.pages.length > 0 && (
        <div className="border-t border-line pt-2">
          <p className="text-[0.75rem] font-medium text-slate">{t(locale, 'relatedPages')}</p>
          <ul className="mt-1 space-y-1">
            {message.pages.map((p) => (
              <li key={p.url}><a href={p.url} className="text-[0.8125rem] text-accent-ink underline-offset-2 hover:underline">{p.title}</a></li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {onTeam && <button type="button" onClick={onTeam} className={`${button} bg-ink text-white hover:bg-ink-3`}>{t(locale, 'sendToTeam')}</button>}
        {onRetry && <button type="button" onClick={onRetry} className={`${button} border border-line-strong bg-white text-ink hover:border-accent-ink`}>{t(locale, 'tryAgain')}</button>}
      </div>
      {message.internal && (
        <p className="break-words rounded-[3px] border border-dashed border-line-strong px-2.5 py-2 text-[0.72rem] text-slate">
          {message.internal.reopensAt
            ? `${t(locale, 'internalReason')} ${new Date(message.internal.reopensAt).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}.`
            : `${t(locale, 'internalOther')} ${message.internal.reason}`}
        </p>
      )}
    </div>
  );
}

function MessageBubble({ message, locale, session, children, onRepeat, onTeam, large }: { message: ChatMessage; locale: Locale; session: Session | null; children?: React.ReactNode; onRepeat?: () => void; onTeam?: () => void; large?: boolean }) {
  const size = large ? 'text-base' : 'text-[0.875rem]';
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className={`max-w-[85%] whitespace-pre-wrap break-words [overflow-wrap:anywhere] rounded-[6px] rounded-br-[2px] bg-ink px-3.5 py-2 text-white ${size}`}>{message.content}</p>
      </div>
    );
  }
  const streaming = message.status === 'streaming';
  return (
    <div className={large ? 'min-w-0' : 'max-w-[94%]'}>
      <div className={`leading-relaxed text-graphite ${size}`} role={message.status === 'error' ? 'alert' : undefined}>
        {message.content ? <Markdown text={message.content} sources={message.sources} /> : streaming && <StreamingIndicator label={message.activity ?? t(locale, 'thinking')} />}
        {streaming && message.content && message.activity && <div className="mt-1.5"><StreamingIndicator label={message.activity} /></div>}
      </div>
      {children}
      {message.error && <p role="alert" className="mt-2 text-[0.8rem] text-danger">{message.error}</p>}
      {message.stopped && <p className="mt-2 text-[0.75rem] text-slate">{t(locale, 'stopped')}</p>}
      {!streaming && message.sources && message.sources.length > 0 && <SourceReferences sources={message.sources} locale={locale} />}
      {message.status === 'error' && <FailedTurn message={message} locale={locale} onRetry={onRepeat} onTeam={onTeam} />}
      {message.status !== 'error' && !streaming && message.content && !message.id.startsWith('local-') && <MessageActions message={message} locale={locale} session={session} onRepeat={onRepeat} />}
    </div>
  );
}

export function SuggestedPrompts({ starters, onPick, disabled }: { starters: Starter[]; onPick: (s: Starter) => void; disabled: boolean }) {
  return (
    <div className="grid gap-2">
      {starters.map((s) => (
        <button key={s.id} type="button" disabled={disabled} onClick={() => onPick(s)} className="rounded-[4px] border border-line-strong bg-white px-3 py-2.5 text-left text-[0.8rem] text-ink transition-colors hover:border-accent-ink hover:text-accent-ink disabled:opacity-50">
          {s.label}
        </button>
      ))}
    </div>
  );
}

export function ChatComposer({ locale, value, onChange, busy, onSend, onStop, inputRef, placeholder, large }: {
  locale: Locale; value: string; onChange: (v: string) => void; busy: boolean; onSend: (text: string) => void; onStop: () => void;
  inputRef: React.RefObject<HTMLTextAreaElement | null>; placeholder?: string; large?: boolean;
}) {
  const id = useId();
  const hint = placeholder ?? t(locale, 'placeholder');
  const button = `grid shrink-0 place-items-center rounded-[4px] ${large ? 'size-11' : 'size-8'}`;
  const submit = () => {
    const text = value.trim();
    if (!text || busy) return; // keep what was typed
    onSend(text);
    onChange('');
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };
  return (
    <form className={large ? '' : 'border-t border-line bg-white p-3'} onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className={`flex items-end gap-2 rounded-[6px] border border-line-strong bg-white focus-within:border-accent-ink ${large ? 'py-2 pr-2 pl-4' : 'px-3 py-2'}`}>
        <label htmlFor={id} className="sr-only">{t(locale, 'yourMessage')}</label>
        <textarea
          id={id} ref={inputRef} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKey}
          rows={1} maxLength={4000} placeholder={hint}
          className={`flex-1 resize-none bg-transparent text-ink placeholder:text-mist focus:outline-none [field-sizing:content] ${large ? 'max-h-52 min-h-11 py-2.5 text-base' : 'max-h-32 min-h-8 py-1 text-[0.875rem]'}`}
        />
        {busy ? (
          <button type="button" onClick={onStop} aria-label={t(locale, 'stop')} className={`${button} bg-paper-2 text-ink hover:bg-line`}><Square size={14} aria-hidden /></button>
        ) : (
          <button type="submit" disabled={!value.trim()} aria-label={t(locale, 'send')} className={`${button} bg-ink text-white transition-opacity hover:bg-ink-3 disabled:opacity-30`}><ArrowUp size={16} aria-hidden /></button>
        )}
      </div>
      <p className="mt-2 px-1 text-[0.68rem] leading-snug text-mist">
        {t(locale, 'privacyLine')} <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">{t(locale, 'privacy')}</a>
      </p>
    </form>
  );
}

function CardView({ card, chat, locale }: { card: Card; chat: Chat; locale: Locale }) {
  switch (card.type) {
    case 'brief': return <ProjectBriefCard card={card} locale={locale} />;
    case 'approval': return (
      <ApprovalDialog card={card} locale={locale} onDecide={async (d) => {
        const r = await api.decide(chat.session!, card.approvalId, d);
        chat.append(r.message, r.card ? [r.card] : undefined);
      }} />
    );
    case 'consent': return (
      <ConsentCard card={card} locale={locale} onDecide={async (granted) => {
        await api.consent(chat.session!, card.purpose, granted);
        void chat.send(granted ? t(locale, 'consentFollowUp') : t(locale, 'consentDeclinedMsg'));
      }} />
    );
    case 'slots': return <SlotPicker card={card} locale={locale} onPick={(start, label) => chat.send(`${t(locale, 'pickSlot')} ${label} (${start}).`)} />;
    case 'link': return <LinkCard card={card} />;
    case 'handoff': return <HumanHandoff locale={locale} />;
    case 'email_draft': return <EmailDraft card={card} locale={locale} />;
    default: return null;
  }
}

/** Follows the end of the conversation until the visitor scrolls up to read. */
export function useFollow(messages: ChatMessage[]) {
  const ref = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const [atEnd, setAtEnd] = useState(true);
  useEffect(() => {
    // Nothing said yet: the welcome is read from the top.
    if (following.current && messages.length) ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'auto' });
  }, [messages]);
  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    following.current = el.scrollHeight - el.scrollTop - el.clientHeight < 64;
    setAtEnd(following.current);
  }, []);
  const follow = useCallback(() => {
    following.current = true;
    setAtEnd(true);
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'auto' });
  }, []);
  return { ref, atEnd, onScroll, follow };
}

export function LatestReply({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return <button type="button" className="mx-auto mb-2 flex min-h-9 items-center gap-2 rounded-full border border-line-strong bg-white px-3 text-xs text-ink shadow-sm" onClick={onClick}><ArrowDown size={14} aria-hidden />{t(locale, 'latestReply')}</button>;
}

/** The messages, their cards and the contact form. */
export function Transcript({ chat, locale, team, onTeam, large }: { chat: Chat; locale: Locale; team: boolean; onTeam: (open: boolean) => void; large?: boolean }) {
  const { messages } = chat;
  return <>
    {messages.map((m, i) => {
      const last = i === messages.length - 1;
      return (
        <MessageBubble key={m.id} message={m} locale={locale} session={chat.session} large={large}
          onRepeat={last && chat.canRepeat ? chat.repeat : undefined} onTeam={last && !team ? () => onTeam(true) : undefined}>
          {m.cards && m.cards.length > 0 && <div className="mt-2.5 space-y-2">{m.cards.map((c, j) => <CardView key={`${m.id}-${j}`} card={c} chat={chat} locale={locale} />)}</div>}
        </MessageBubble>
      );
    })}
    {team && (
      <LeadQualification locale={locale} need={messages.findLast((m) => m.role === 'user')?.content.slice(0, 2000)} onCancel={() => onTeam(false)} onSubmit={async (v) => {
        await api.lead(await chat.ensureSession(t(locale, 'talkToTeam')), v);
        onTeam(false);
        chat.append(t(locale, 'leadDone'));
      }} />
    )}
  </>;
}

/** A conversation that could not be opened, with what to do next. */
export function OpenProblem({ chat, locale }: { chat: Chat; locale: Locale }) {
  if (!chat.notice) return null;
  const { kind, session } = chat.notice;
  return (
    <div className="rounded-[4px] border border-line-strong bg-white p-4">
      <p role="alert" className="text-sm text-graphite">{t(locale, kind === 'expired' ? 'conversationGone' : 'connectionFailed')}</p>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        {kind === 'failed' && <button type="button" onClick={() => void chat.open(session, chat.mode)} className="rounded bg-ink px-3 py-2 text-white">{t(locale, 'tryAgain')}</button>}
        <button type="button" onClick={() => chat.reset()} className="min-h-9 text-accent-ink underline underline-offset-2">{t(locale, 'newChat')}</button>
        <a href={locale === 'fr' ? '/fr/contact' : '/contact'} className="text-accent-ink underline underline-offset-2">{t(locale, 'talkToTeam')}</a>
      </div>
    </div>
  );
}
