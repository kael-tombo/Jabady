'use client';

import { Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpRight, Check, Copy, Download, Moon, PanelLeft, Sun, UserRound } from 'lucide-react';
import { isMode, modeById, modes, type ModeId } from '@/concierge/modes';
import { conciergePath, takeAsk } from './ask';
import { ChatComposer, LatestReply, OpenProblem, StreamingIndicator, Transcript, useFollow } from './parts';
import Sidebar from './Sidebar';
import ThinkingForm from './ThinkingForm';
import { transcriptMarkdown, readThreads, serverThreads, subscribeThreads, type Thread } from './threads';
import { useChat } from './useChat';
import { t } from './strings';

interface Arrival { mode?: ModeId; topic?: string; question?: string; resume?: boolean }

/** Reads what the visitor arrived with (?mode, ?topic, ?q, ?resume) and clears it, so the same link works again. */
function Arrivals({ onArrive }: { onArrive: (a: Arrival) => void }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = params.toString();
  useEffect(() => {
    const id = setTimeout(() => {
      const p = new URLSearchParams(query);
      const mode = p.get('mode');
      onArrive({
        mode: isMode(mode) ? mode : undefined, topic: p.get('topic')?.slice(0, 120) || undefined,
        question: p.get('q')?.slice(0, 240) || undefined, resume: p.has('resume'),
      });
      if (query) router.replace(pathname, { scroll: false });
    });
    return () => clearTimeout(id);
  }, [query, onArrive, router, pathname]);
  return null;
}

const THEME = 'jabady:concierge-theme';
const themeListeners = new Set<() => void>();
const subscribeTheme = (f: () => void) => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  themeListeners.add(f);
  system.addEventListener('change', f);
  return () => { themeListeners.delete(f); system.removeEventListener('change', f); };
};
let chosen: string | null = null;
function isDark() {
  try { chosen ??= localStorage.getItem(THEME); } catch { /* private mode: this page view only */ }
  return chosen ? chosen === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
}
function setDark(dark: boolean) {
  chosen = dark ? 'dark' : 'light';
  try { localStorage.setItem(THEME, chosen); } catch { /* as above */ }
  themeListeners.forEach((f) => f());
}

const tool = 'grid size-11 shrink-0 place-items-center rounded-[4px] text-slate hover:bg-paper-2 hover:text-ink disabled:opacity-40';

/** The Concierge page: conversations on the left, one conversation in the middle. */
export default function Workspace({ fr = false }: { fr?: boolean }) {
  const locale = fr ? 'fr' : 'en'; // the page's language; answers follow the visitor's
  const l = fr ? 1 : 0;
  const tr = (en: string, f: string) => (fr ? f : en);
  const chat = useChat(locale, conciergePath(fr));
  const { messages, mode, busy, loading, reset, resume, send } = chat;
  const threads = useSyncExternalStore(subscribeThreads, readThreads, serverThreads);
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  const [draft, setDraft] = useState('');
  const [team, setTeam] = useState(false);
  const [list, setList] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { ref, atEnd, onScroll, follow } = useFollow(messages);

  const active = threads.find((x) => x.conversationId === chat.session?.conversationId);
  const welcome = messages.length === 0 && !loading && !chat.notice && !team;
  const area = mode ? modeById(mode) : undefined;
  const shown = area ?? modes[0];
  const title = active?.title ?? messages[0]?.content.slice(0, 70) ?? 'Jabady AI';

  // The cookie banner would cover the message field. Nothing optional runs until it is answered on another page.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-chat-open', true);
    return () => document.documentElement.removeAttribute('data-chat-open');
  }, []);

  const start = useCallback((next?: ModeId) => {
    reset(next);
    setTeam(false);
    setList(false);
    setDraft('');
  }, [reset]);

  const onArrive = useCallback((a: Arrival) => {
    const waiting = takeAsk();
    if (waiting) {
      start(waiting.mode);
      void send(waiting.prompt, { mode: waiting.mode });
    } else if (a.resume) resume();
    else if (a.mode || a.topic || a.question) {
      start(a.mode);
      setDraft(a.question ?? (a.topic ? (fr ? `Parlez-moi de : ${a.topic}` : `Tell me about ${a.topic}`) : ''));
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [fr, resume, send, start]);

  const ask = (text: string) => { follow(); void send(text); };
  const openThread = (x: Thread) => { setTeam(false); setList(false); follow(); void chat.open(x, x.mode); };
  const markdown = () => transcriptMarkdown(title, messages, locale, window.location.origin);
  const download = () => {
    const url = URL.createObjectURL(new Blob([markdown()], { type: 'text/markdown' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `jabady-ai-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const asked = new Set(messages.filter((m) => m.role === 'user').map((m) => m.content));
  const last = messages.at(-1);
  const followUps = !busy && !team && last?.role === 'assistant' && last.status === 'done' && !last.stopped && !last.cards?.length
    ? (area ?? modeById('solve')).followUps.map((x) => x[l]).filter((x) => !asked.has(x)) : [];
  const copyLabel = tr('Copy the conversation', 'Copier la conversation');
  const downloadLabel = tr('Download the conversation', 'Télécharger la conversation');

  return (
    <div lang={locale} className={`concierge-space relative flex bg-paper text-graphite ${dark ? 'concierge-dark' : ''}`}>
      <Suspense fallback={null}><Arrivals onArrive={onArrive} /></Suspense>
      <Sidebar fr={fr} threads={threads} activeId={chat.session?.conversationId} shown={list} onOpen={openThread}
        onNew={(m) => { start(m); inputRef.current?.focus(); }} onErase={chat.erase} onClose={() => setList(false)} />
      <section aria-label={tr('Conversation with Jabady AI', 'Conversation avec Jabady AI')} className={`${list ? 'hidden lg:flex' : 'flex'} min-w-0 flex-1 flex-col`}>
        <div className="flex min-h-14 items-center gap-1 border-b border-line px-2 sm:px-4">
          <button type="button" className={`${tool} lg:hidden`} onClick={() => setList(true)} aria-label={tr('Conversations and topics', 'Conversations et thèmes')}><PanelLeft size={19} aria-hidden /></button>
          <div className="min-w-0 flex-1 px-2">
            {welcome ? <p className="font-semibold text-ink">Jabady AI</p> : <h1 className="truncate text-base">{title}</h1>}
            {area && !welcome && <p className="truncate text-[0.8rem] text-slate">{area.name[l]}</p>}
          </div>
          {messages.length > 0 && <>
            <button type="button" className={tool} aria-label={copied ? t(locale, 'copied') : copyLabel} title={copyLabel}
              onClick={async () => { await navigator.clipboard.writeText(markdown()); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
              {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            </button>
            <button type="button" className={tool} onClick={download} aria-label={downloadLabel} title={downloadLabel}><Download size={18} aria-hidden /></button>
          </>}
          <button type="button" className={tool} onClick={() => setDark(!dark)} aria-label={dark ? tr('Use the light theme', 'Passer au thème clair') : tr('Use the dark theme', 'Passer au thème sombre')}>
            {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
          <button type="button" onClick={() => { setTeam(true); setTimeout(follow, 50); }} aria-label={t(locale, 'talkToTeam')} className="ml-1 inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-line-strong px-3 text-sm font-medium text-ink hover:border-ink">
            <UserRound size={16} aria-hidden /><span className="hidden sm:inline">{t(locale, 'talkToTeam')}</span>
          </button>
        </div>

        <div ref={ref} onScroll={onScroll} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className={`mx-auto w-full px-4 sm:px-8 ${welcome ? 'max-w-5xl py-8 lg:py-12' : 'max-w-3xl space-y-7 py-8'}`}>
            {welcome && (
              <div className="grid items-center gap-10 xl:grid-cols-[1fr_17rem]">
                <div className="min-w-0">
                  <h1 className="max-w-2xl text-h2">{tr('Explore what’s possible with Jabady.', 'Explorez ce qui est possible avec Jabady.')}</h1>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">{tr('Discover our technologies, talk through a challenge or shape an idea. You don’t need to know the technology: describe what you want to achieve.', 'Découvrez nos technologies, parlez d’une difficulté ou précisez une idée. Inutile de connaître la technologie : décrivez ce que vous voulez obtenir.')}</p>
                  <fieldset className="mt-7">
                    <legend className="text-sm font-medium text-ink">{tr('What brings you here?', 'Qu’est-ce qui vous amène ?')}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {modes.map((m) => (
                        <label key={m.id} className="flex min-h-11 cursor-pointer items-center rounded-[4px] border border-line-strong bg-white px-4 text-[0.95rem] font-medium text-ink hover:border-accent-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent-ink">
                          <input type="radio" name="concierge-mode" value={m.id} checked={shown.id === m.id} onChange={() => chat.setMode(m.id)} className="sr-only" />{m.name[l]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <p aria-live="polite" className="mt-6 max-w-2xl leading-relaxed">{shown.helps[l]}</p>
                  <ul className="mt-3 max-w-2xl border-t border-line">
                    {shown.questions.map((q) => (
                      <li key={q[0]} className="border-b border-line">
                        <button type="button" onClick={() => { chat.setMode(shown.id); void send(q[l], { mode: shown.id }); }} className="group flex min-h-12 w-full items-center justify-between gap-4 py-2.5 text-left font-medium text-ink hover:text-accent-ink">
                          {q[l]}<ArrowUpRight aria-hidden size={17} className="shrink-0 text-slate group-hover:text-accent-ink" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="hidden text-ink xl:block">
                  <ThinkingForm focus={shown.id} light={!dark} pauseLabel={tr('Pause the animation', 'Arrêter l’animation')} playLabel={tr('Play the animation', 'Relancer l’animation')} />
                </div>
              </div>
            )}
            {loading && <div role="status"><StreamingIndicator label={t(locale, 'connecting')} /></div>}
            <OpenProblem chat={chat} locale={locale} />
            <Transcript chat={chat} locale={locale} team={team} onTeam={setTeam} large />
            {followUps.length > 0 && (
              <ul aria-label={tr('Suggested next questions', 'Questions suggérées')} className="flex flex-wrap gap-2">
                {followUps.map((q) => (
                  <li key={q}><button type="button" onClick={() => ask(q)} className="min-h-10 rounded-[4px] border border-line-strong bg-white px-3.5 py-1.5 text-left text-sm text-ink hover:border-accent-ink hover:text-accent-ink">{q}</button></li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {!atEnd && !welcome && <LatestReply locale={locale} onClick={follow} />}
        <p className="sr-only" role="status" aria-live="polite">{chat.announce}</p>
        <div className="mx-auto w-full max-w-3xl px-3 pb-3 sm:px-8 sm:pb-4">
          <ChatComposer large locale={locale} value={draft} onChange={setDraft} busy={busy} onSend={ask} onStop={chat.stop} inputRef={inputRef} placeholder={messages.length === 0 ? shown.invite[l] : tr('Reply to Jabady AI', 'Répondre à Jabady AI')} />
        </div>
      </section>
    </div>
  );
}
