'use client';

import { useState } from 'react';
import { Bookmark, BookmarkCheck, Ellipsis, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { modes, type ModeId } from '@/concierge/modes';
import type { Session } from './client';
import { editThread, searchThreads, threadTitle, type Thread } from './threads';
import { t } from './strings';

type Erase = (s: Session) => Promise<boolean>;

function ThreadRow({ thread, active, fr, onOpen, onErase }: { thread: Thread; active: boolean; fr: boolean; onOpen: () => void; onErase: Erase }) {
  const [menu, setMenu] = useState(false);
  const [name, setName] = useState<string | null>(null);
  const locale = fr ? 'fr' : 'en';
  const tr = (en: string, f: string) => (fr ? f : en);
  const action = 'grid size-10 place-items-center rounded-[4px] text-slate hover:bg-paper hover:text-ink';

  if (name !== null) {
    const save = () => {
      const next = threadTitle(name);
      if (next) editThread(thread.conversationId, { title: next });
      setName(null);
    };
    return (
      <li>
        <form onSubmit={(e) => { e.preventDefault(); save(); }} className="flex items-center gap-1 py-1">
          <input autoFocus value={name} maxLength={70} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setName(null); }}
            aria-label={tr('Conversation name', 'Nom de la conversation')} className="min-h-10 w-full min-w-0 rounded-[4px] border border-line-strong bg-white px-2.5 text-sm text-ink" />
          <button type="submit" className="min-h-10 rounded-[4px] bg-ink px-3 text-sm font-medium text-white">{tr('Save', 'OK')}</button>
        </form>
      </li>
    );
  }

  const keep = tr('Keep at the top', 'Garder en haut');
  const remove = async () => {
    if (!window.confirm(t(locale, 'eraseConfirm'))) return;
    if (!(await onErase(thread))) window.alert(t(locale, 'eraseFailed'));
  };
  return (
    <li className={`rounded-[4px] ${active ? 'bg-white' : 'hover:bg-white/60'}`}>
      <div className="flex items-center">
        <button type="button" onClick={onOpen} aria-current={active ? 'true' : undefined} className={`min-h-10 min-w-0 flex-1 truncate px-2.5 text-left text-sm text-ink ${active ? 'font-medium' : ''}`}>{thread.title}</button>
        <button type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-label={`${tr('Options for', 'Options pour')} ${thread.title}`} className="grid size-10 shrink-0 place-items-center rounded-[4px] text-slate hover:text-ink"><Ellipsis size={16} aria-hidden /></button>
      </div>
      {menu && (
        <div className="flex gap-1 px-1 pb-1">
          <button type="button" className={action} onClick={() => { setMenu(false); setName(thread.title); }} aria-label={tr('Rename', 'Renommer')} title={tr('Rename', 'Renommer')}><Pencil size={16} aria-hidden /></button>
          <button type="button" className={action} onClick={() => { setMenu(false); editThread(thread.conversationId, { saved: !thread.saved }); }} aria-pressed={Boolean(thread.saved)} aria-label={keep} title={keep}>
            {thread.saved ? <BookmarkCheck size={16} aria-hidden /> : <Bookmark size={16} aria-hidden />}
          </button>
          <button type="button" className={action} onClick={remove} aria-label={tr('Delete', 'Supprimer')} title={tr('Delete', 'Supprimer')}><Trash2 size={16} aria-hidden /></button>
        </div>
      )}
    </li>
  );
}

/** Conversations of this browser, and the six ways to start a new one. On small screens it takes the place of the chat. */
export default function Sidebar({ fr, threads, activeId, shown, onOpen, onNew, onErase, onClose }: {
  fr: boolean; threads: Thread[]; activeId?: string; shown: boolean;
  onOpen: (x: Thread) => void; onNew: (mode?: ModeId) => void; onErase: Erase; onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const tr = (en: string, f: string) => (fr ? f : en);
  const found = searchThreads(threads, query);
  const groups: [string, Thread[]][] = [
    [tr('Saved', 'Enregistrées'), found.filter((x) => x.saved)],
    [tr('Recent', 'Récentes'), found.filter((x) => !x.saved)],
  ];
  const heading = 'px-2.5 pt-5 pb-1.5 text-[0.8rem] font-medium text-slate';
  const searchLabel = tr('Search conversations', 'Chercher une conversation');
  return (
    <aside aria-label={tr('Conversations and topics', 'Conversations et thèmes')} className={`${shown ? 'flex' : 'hidden'} w-full shrink-0 flex-col border-r border-line bg-paper-2 lg:flex lg:w-72`}>
      <div className="flex items-center gap-2 p-3">
        <button type="button" onClick={() => onNew()} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-ink px-4 text-sm font-medium text-white hover:bg-ink-3"><Plus size={17} aria-hidden />{t(fr ? 'fr' : 'en', 'newChat')}</button>
        <button type="button" onClick={onClose} aria-label={tr('Back to the conversation', 'Revenir à la conversation')} className="grid size-11 shrink-0 place-items-center rounded-[4px] text-slate hover:bg-white hover:text-ink lg:hidden"><X size={19} aria-hidden /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
        {threads.length > 0 && (
          <div className="relative mx-1">
            <Search aria-hidden size={16} className="absolute top-3 left-3 text-slate" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchLabel} aria-label={searchLabel}
              className="min-h-10 w-full rounded-[4px] border border-line-strong bg-white pr-2 pl-9 text-sm text-ink placeholder:text-mist" />
          </div>
        )}
        {groups.map(([name, items]) => items.length > 0 && (
          <div key={name}>
            <h2 className={heading}>{name}</h2>
            <ul>{items.map((x) => <ThreadRow key={x.conversationId} thread={x} active={x.conversationId === activeId} fr={fr} onOpen={() => onOpen(x)} onErase={onErase} />)}</ul>
          </div>
        ))}
        {query && found.length === 0 && <p role="status" className="px-2.5 py-4 text-sm text-slate">{tr('No conversation has that name.', 'Aucune conversation ne porte ce nom.')}</p>}
        <h2 className={heading}>{tr('Start from a topic', 'Partir d’un thème')}</h2>
        <ul>{modes.map((m) => <li key={m.id}><button type="button" onClick={() => onNew(m.id)} className="min-h-10 w-full rounded-[4px] px-2.5 text-left text-sm text-ink hover:bg-white/60">{m.name[fr ? 1 : 0]}</button></li>)}</ul>
      </div>
      <p className="border-t border-line px-4 py-3 text-[0.78rem] leading-snug text-slate">{tr('This list stays in this browser. On a shared computer, delete your conversations before you leave.', 'Cette liste reste dans ce navigateur. Sur un ordinateur partagé, supprimez vos conversations avant de partir.')}</p>
    </aside>
  );
}
