'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Ellipsis, Maximize2, X } from 'lucide-react';
import { greeting, startersFor } from '@/concierge/i18n';
import { AssistantMark } from './ConciergeLauncher';
import { conciergePath } from './ask';
import { ChatComposer, LatestReply, OpenProblem, StreamingIndicator, SuggestedPrompts, Transcript, useFollow } from './parts';
import { t } from './strings';
import type { Locale } from './client';
import { useChat } from './useChat';
import Markdown from './Markdown';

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
          <div role="menu" className="absolute right-0 top-9 z-10 w-56 rounded-[4px] border border-line bg-white p-1 shadow-xl" onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setMenu(false); } }}>
            <button role="menuitem" type="button" className={item} onClick={() => { setMenu(false); onTeam(); }}>{t(locale, 'talkToTeam')}</button>
            <button role="menuitem" type="button" className={item} onClick={() => { setMenu(false); onNew(); }}>{t(locale, 'newChat')}</button>
            <button role="menuitem" type="button" className={`${item} text-danger`} onClick={() => { setMenu(false); onErase(); }}>{t(locale, 'erase')}</button>
          </div>
        )}
      </div>
      <Link href={`${conciergePath(locale === 'fr')}?resume=1`} onClick={onClose} aria-label={t(locale, 'expand')} title={t(locale, 'expand')} className="grid size-8 place-items-center rounded text-white/70 hover:bg-white/10 hover:text-white">
        <Maximize2 size={16} aria-hidden />
      </Link>
      <button type="button" onClick={onClose} aria-label={t(locale, 'close')} className="grid size-8 place-items-center rounded text-white/70 hover:bg-white/10 hover:text-white">
        <X size={18} aria-hidden />
      </button>
    </header>
  );
}

/** Quick help in the corner of any page. The full page (/ai-concierge) continues the same conversation. */
export default function ConciergePanel({ initialLocale, onClose }: { initialLocale: Locale; onClose: () => void }) {
  const pathname = usePathname() || '/';
  const chat = useChat(initialLocale, pathname);
  const { locale, messages, busy, loading, resume } = chat;
  const [team, setTeam] = useState(false);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { ref, atEnd, onScroll, follow } = useFollow(messages);

  useEffect(() => {
    const id = setTimeout(resume);
    inputRef.current?.focus();
    return () => clearTimeout(id);
  }, [resume]);

  const send = (text: string) => { follow(); void chat.send(text); };
  const erase = async () => {
    if (!window.confirm(t(locale, 'eraseConfirm'))) return;
    setTeam(false);
    if (!chat.session) chat.reset();
    else if (!(await chat.erase(chat.session))) window.alert(t(locale, 'eraseFailed'));
  };

  return (
    <div
      role="dialog" aria-labelledby="concierge-title" lang={locale}
      className="fixed inset-0 z-[55] flex flex-col overflow-hidden bg-paper sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(680px,calc(100dvh-8rem))] sm:w-[400px] sm:rounded-[6px] sm:border sm:border-line sm:shadow-[0_24px_64px_-16px_rgb(10_22_40/0.35)] motion-safe:animate-[concierge-in_220ms_var(--ease-out-expo)]"
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
    >
      <ConciergeHeader
        locale={locale} onClose={onClose}
        onLocale={() => chat.setLocale(locale === 'en' ? 'fr' : 'en')}
        onNew={() => { setTeam(false); chat.reset(); }}
        onErase={erase} onTeam={() => setTeam(true)}
      />
      <div ref={ref} onScroll={onScroll} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
        {loading && <div role="status"><StreamingIndicator label={t(locale, 'connecting')} /></div>}
        <OpenProblem chat={chat} locale={locale} />
        {!loading && !chat.notice && messages.length === 0 && <>
          <div className="max-w-[94%] text-[0.875rem] leading-relaxed text-graphite"><Markdown text={greeting[locale]} /></div>
          {!team && <SuggestedPrompts starters={startersFor(locale, pathname)} disabled={busy} onPick={(s) => send(s.prompt)} />}
        </>}
        <Transcript chat={chat} locale={locale} team={team} onTeam={setTeam} />
      </div>
      {!atEnd && <LatestReply locale={locale} onClick={follow} />}
      <p className="sr-only" role="status" aria-live="polite">{chat.announce}</p>
      <ChatComposer locale={locale} value={draft} onChange={setDraft} busy={busy} onSend={send} onStop={chat.stop} inputRef={inputRef} />
    </div>
  );
}
