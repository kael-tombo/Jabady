'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp, Check, Copy, Ellipsis, RotateCcw, Square, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import Markdown from './Markdown';
import { ApprovalDialog, ConsentCard, EmailDraft, HumanHandoff, LeadQualification, LinkCard, ProjectBriefCard, SlotPicker } from './cards';
import { api, ApiError, loadSession, saveSession, streamChat, type Card, type ChatMessage, type Locale, type Session, type Source } from './client';
import { t } from './strings';
import { AssistantMark } from './ConciergeLauncher';

interface Starter { id: string; label: string; prompt: string }

const uid = () => Math.random().toString(36).slice(2, 10);

// ------------------------------------------------------------------ header
function ConciergeHeader({ locale, onClose, onLocale, onNew, onErase, onTeam }: {
  locale: Locale; onClose: () => void; onLocale: () => void; onNew: () => void; onErase: () => void; onTeam: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const item = 'block w-full rounded px-3 py-2 text-left text-[0.8125rem] text-graphite hover:bg-paper-2 focus-visible:bg-paper-2';
  return (
    <header className="on-dark relative flex items-center gap-3 bg-ink px-4 py-3 text-white">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10"><AssistantMark className="size-5" /></span>
      <div className="min-w-0 flex-1">
        <h2 id="concierge-title" className="flex items-center gap-2 text-[0.95rem] font-semibold text-white">
          {t(locale, 'title')}
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
        </h2>
        <p className="truncate text-[0.72rem] text-white/60">{t(locale, 'subtitle')}</p>
      </div>
      <button type="button" onClick={onLocale} className="rounded px-2 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-white/70 hover:bg-white/10 hover:text-white" aria-label={t(locale, 'language')}>
        {locale === 'en' ? 'FR' : 'EN'}
      </button>
      <div className="relative">
        <button type="button" aria-label={t(locale, 'menu')} aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((v) => !v)} className="grid size-8 place-items-center rounded text-white/70 hover:bg-white/10 hover:text-white">
          <Ellipsis size={18} aria-hidden />
        </button>
        {menu && (
          <div role="menu" className="absolute right-0 top-9 z-10 w-56 rounded-[4px] border border-line bg-white p-1 shadow-xl" onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
            <button role="menuitem" type="button" className={item} onClick={() => { setMenu(false); onTeam(); }}>{t(locale, 'talkToTeam')}</button>
            <button role="menuitem" type="button" className={item} onClick={() => { setMenu(false); onNew(); }}>{t(locale, 'newChat')}</button>
            <button role="menuitem" type="button" className={`${item} text-danger`} onClick={() => { setMenu(false); onErase(); }}>{t(locale, 'erase')}</button>
          </div>
        )}
      </div>
      <button type="button" onClick={onClose} aria-label={t(locale, 'close')} className="grid size-8 place-items-center rounded text-white/70 hover:bg-white/10 hover:text-white">
        <X size={18} aria-hidden />
      </button>
    </header>
  );
}

// ------------------------------------------------------------------ message pieces
function StreamingIndicator({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8rem] text-slate">
      <span className="flex gap-1" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-pulse rounded-full bg-accent-ink" style={{ animationDelay: `${i * 160}ms` }} />)}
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
            <a href={refs[0].url} className="truncate text-accent-ink underline-offset-2 hover:underline">{refs[0].title}</a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function MessageActions({ message, locale, session, onRetry }: { message: ChatMessage; locale: Locale; session: Session | null; onRetry?: () => void }) {
  const [copied, setCopied] = useState(false);
  const [rated, setRated] = useState<number | null>(message.feedback ?? null);
  const icon = 'grid size-7 place-items-center rounded text-mist hover:bg-paper-2 hover:text-ink';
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
      {onRetry && <button type="button" className={icon} aria-label={t(locale, 'retry')} onClick={onRetry}><RotateCcw size={14} aria-hidden /></button>}
      {rated !== null && <span className="ml-1 text-[0.7rem] text-mist" role="status">{t(locale, 'thanks')}</span>}
    </div>
  );
}

function MessageBubble({ message, locale, session, children, onRetry }: { message: ChatMessage; locale: Locale; session: Session | null; children?: React.ReactNode; onRetry?: () => void }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-[6px] rounded-br-[2px] bg-ink px-3.5 py-2 text-[0.875rem] text-white">{message.content}</p>
      </div>
    );
  }
  const streaming = message.status === 'streaming';
  return (
    <div className="max-w-[94%]">
      <div className={`text-[0.875rem] leading-relaxed text-graphite ${message.status === 'error' ? 'text-danger' : ''}`}>
        {message.content ? <Markdown text={message.content} sources={message.sources} /> : streaming && <StreamingIndicator label={message.activity ?? t(locale, 'thinking')} />}
        {streaming && message.content && message.activity && <div className="mt-1.5"><StreamingIndicator label={message.activity} /></div>}
      </div>
      {children}
      {!streaming && message.sources && message.sources.length > 0 && <SourceReferences sources={message.sources} locale={locale} />}
      {!streaming && message.content && <MessageActions message={message} locale={locale} session={session} onRetry={onRetry} />}
    </div>
  );
}

function SuggestedPrompts({ starters, onPick }: { starters: Starter[]; onPick: (s: Starter) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {starters.map((s) => (
        <button key={s.id} type="button" onClick={() => onPick(s)} className="rounded-[3px] border border-line-strong bg-white px-3 py-1.5 text-left text-[0.8rem] text-ink transition-colors hover:border-accent-ink hover:text-accent-ink">
          {s.label}
        </button>
      ))}
    </div>
  );
}

function ChatComposer({ locale, busy, onSend, onStop, inputRef }: { locale: Locale; busy: boolean; onSend: (text: string) => void; onStop: () => void; inputRef: React.RefObject<HTMLTextAreaElement | null> }) {
  const [value, setValue] = useState('');
  const submit = () => {
    const text = value.trim();
    if (!text || busy) return;
    onSend(text);
    setValue('');
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };
  return (
    <form className="border-t border-line bg-white p-3" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className="flex items-end gap-2 rounded-[4px] border border-line-strong bg-white px-3 py-2 focus-within:border-accent-ink">
        <label htmlFor="concierge-input" className="sr-only">{t(locale, 'placeholder')}</label>
        <textarea
          id="concierge-input" ref={inputRef} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKey}
          rows={1} maxLength={4000} placeholder={t(locale, 'placeholder')}
          className="max-h-32 min-h-6 flex-1 resize-none bg-transparent text-[0.875rem] text-ink placeholder:text-mist focus:outline-none [field-sizing:content]"
        />
        {busy ? (
          <button type="button" onClick={onStop} aria-label={t(locale, 'stop')} className="grid size-8 shrink-0 place-items-center rounded-[4px] bg-paper-2 text-ink hover:bg-line"><Square size={14} aria-hidden /></button>
        ) : (
          <button type="submit" disabled={!value.trim()} aria-label={t(locale, 'send')} className="grid size-8 shrink-0 place-items-center rounded-[4px] bg-ink text-white transition-opacity hover:bg-ink-3 disabled:opacity-30"><ArrowUp size={16} aria-hidden /></button>
        )}
      </div>
      <p className="mt-2 px-1 text-[0.68rem] leading-snug text-mist">
        {t(locale, 'privacyLine')} <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">{t(locale, 'privacy')}</a>
      </p>
    </form>
  );
}

// ------------------------------------------------------------------ panel
export default function ConciergePanel({ initialLocale, onClose }: { initialLocale: Locale; onClose: () => void }) {
  const pathname = usePathname() || '/';
  const [session, setSession] = useState<Session | null>(null);
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [starters, setStarters] = useState<Starter[]>([]);
  const [busy, setBusy] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [announce, setAnnounce] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const lastUserText = useRef('');

  const boot = useCallback(async (loc: Locale, fresh = false) => {
    const saved = fresh ? null : loadSession();
    if (saved) {
      try {
        const tr = await api.transcript(saved);
        setSession(saved);
        setLocale(saved.locale);
        setMessages(tr.messages.map((m) => ({ id: m.id, role: m.role, content: m.content, sources: m.sources ?? undefined, cards: m.cards ?? undefined, feedback: m.feedback, status: 'done' })));
        return;
      } catch {
        saveSession(null); // expired, deleted or foreign — start over
      }
    }
    const started = await api.start(loc, pathname);
    const s = { conversationId: started.conversationId, token: started.token, locale: started.locale };
    saveSession(s);
    setSession(s);
    setStarters(started.starters);
    setMessages([{ id: 'local-greeting', role: 'assistant', content: started.greeting, status: 'done' }]);
  }, [pathname]);

  useEffect(() => {
    boot(initialLocale).catch(() => setMessages([{ id: 'local-err', role: 'assistant', content: t(initialLocale, 'errorGeneric'), status: 'error' }]));
    inputRef.current?.focus();
    return () => abortRef.current?.abort();
  }, [boot, initialLocale]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [messages, showLead]);

  const patchLast = (fn: (m: ChatMessage) => ChatMessage) => setMessages((ms) => ms.map((m, i) => (i === ms.length - 1 ? fn(m) : m)));

  const send = useCallback(async (text: string) => {
    if (!session || busy) return;
    lastUserText.current = text;
    setStarters([]);
    setBusy(true);
    setMessages((ms) => [...ms, { id: `local-${uid()}`, role: 'user', content: text }, { id: `local-${uid()}`, role: 'assistant', content: '', status: 'streaming' }]);
    const abort = new AbortController();
    abortRef.current = abort;
    try {
      for await (const ev of streamChat(session, text, pathname, abort.signal)) {
        if (ev.type === 'meta' && ev.locale !== locale) setLocale(ev.locale);
        else if (ev.type === 'delta') patchLast((m) => ({ ...m, content: m.content + ev.text, activity: undefined }));
        else if (ev.type === 'tool') patchLast((m) => ({ ...m, activity: ev.status === 'running' ? (ev.name === 'search_knowledge' ? t(locale, 'searching') : t(locale, 'working')) : undefined }));
        else if (ev.type === 'card') patchLast((m) => ({ ...m, cards: [...(m.cards ?? []), ev.card] }));
        else if (ev.type === 'sources') patchLast((m) => ({ ...m, sources: ev.sources }));
        else if (ev.type === 'done') {
          patchLast((m) => ({ ...m, id: ev.messageId, status: 'done', activity: undefined }));
          setAnnounce(t(locale, 'title'));
        } else if (ev.type === 'error') patchLast((m) => ({ ...m, content: ev.message, status: 'error' }));
      }
    } catch (err) {
      if (abort.signal.aborted) patchLast((m) => ({ ...m, status: 'done' }));
      else patchLast((m) => ({ ...m, content: err instanceof ApiError && err.status === 429 ? t(locale, 'rateLimited') : err instanceof Error ? err.message : t(locale, 'errorGeneric'), status: 'error' }));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }, [session, busy, pathname, locale]);

  const retry = () => {
    setMessages((ms) => ms.slice(0, -2));
    void send(lastUserText.current);
  };

  const appendServerMessage = (content: string, cards?: Card[]) => setMessages((ms) => [...ms, { id: `local-${uid()}`, role: 'assistant', content, cards, status: 'done' }]);

  const renderCard = (card: Card, key: string) => {
    switch (card.type) {
      case 'brief': return <ProjectBriefCard key={key} card={card} locale={locale} />;
      case 'approval': return (
        <ApprovalDialog key={key} card={card} locale={locale} onDecide={async (d) => {
          const r = await api.decide(session!, card.approvalId, d);
          appendServerMessage(r.message, r.card ? [r.card] : undefined);
        }} />
      );
      case 'consent': return (
        <ConsentCard key={key} card={card} locale={locale} onDecide={async (granted) => {
          await api.consent(session!, card.purpose, granted);
          void send(granted ? t(locale, 'consentFollowUp') : t(locale, 'consentDeclinedMsg'));
        }} />
      );
      case 'slots': return <SlotPicker key={key} card={card} locale={locale} onPick={(start, label) => send(`${t(locale, 'pickSlot')} ${label} (${start}).`)} />;
      case 'link': return <LinkCard key={key} card={card} />;
      case 'handoff': return <HumanHandoff key={key} locale={locale} />;
      case 'email_draft': return <EmailDraft key={key} card={card} locale={locale} />;
      default: return null;
    }
  };

  const erase = async () => {
    if (!session || !window.confirm(t(locale, 'eraseConfirm'))) return;
    await api.erase(session).catch(() => undefined);
    saveSession(null);
    await boot(locale, true);
  };

  return (
    <div
      role="dialog" aria-labelledby="concierge-title"
      className="fixed inset-0 z-[55] flex flex-col overflow-hidden bg-paper sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(680px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-[6px] sm:border sm:border-line sm:shadow-[0_24px_64px_-16px_rgb(10_22_40/0.35)] motion-safe:animate-[concierge-in_220ms_var(--ease-out-expo)]"
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
    >
      <ConciergeHeader
        locale={locale}
        onClose={onClose}
        onLocale={() => setLocale((l) => (l === 'en' ? 'fr' : 'en'))}
        onNew={() => { abortRef.current?.abort(); saveSession(null); void boot(locale, true); }}
        onErase={erase}
        onTeam={() => setShowLead(true)}
      />
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="off">
        {messages.map((m, i) => (
          <MessageBubble key={m.id} message={m} locale={locale} session={session} onRetry={m.status === 'error' && i === messages.length - 1 && lastUserText.current ? retry : undefined}>
            {m.cards && m.cards.length > 0 && <div className="mt-2.5 space-y-2">{m.cards.map((c, j) => renderCard(c, `${m.id}-${j}`))}</div>}
          </MessageBubble>
        ))}
        {starters.length > 0 && messages.length <= 1 && <SuggestedPrompts starters={starters} onPick={(s) => send(s.prompt)} />}
        {showLead && session && (
          <LeadQualification locale={locale} onCancel={() => setShowLead(false)} onSubmit={async (v) => {
            await api.lead(session, v);
            setShowLead(false);
            appendServerMessage(t(locale, 'leadDone'));
          }} />
        )}
      </div>
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      <ChatComposer locale={locale} busy={busy} onSend={send} onStop={() => abortRef.current?.abort()} inputRef={inputRef} />
    </div>
  );
}
