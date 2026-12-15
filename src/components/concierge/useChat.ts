'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ModeId } from '@/concierge/modes';
import { api, ApiError, loadSession, saveSession, streamChat, type Card, type ChatMessage, type Locale, type Session } from './client';
import { forgetThread, touchThread } from './threads';
import { t } from './strings';

const uid = () => Math.random().toString(36).slice(2, 10);
const gone = (err: unknown) => err instanceof ApiError && [401, 403, 404, 410].includes(err.status);

/** An answer as a screen reader should say it: no citation numbers, link targets or markdown marks. */
const spoken = (markdown: string) => markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s?\[\d{1,2}\]/g, '').replace(/[*#`>_|]/g, '').trim();

/** What the visitor reads while a tool runs. */
function activityFor(tool: string, locale: Locale): string {
  if (tool === 'generate_project_brief') return t(locale, 'writingBrief');
  if (tool === 'search_knowledge' || tool.startsWith('get_')) return t(locale, 'searching');
  if (/^(analyze|identify|recommend)_/.test(tool)) return t(locale, 'analysing');
  return t(locale, 'working');
}

/**
 * One conversation with Jabady AI, shared by the corner panel and the full page. The server conversation is created
 * with the first message, so opening the assistant stores nothing.
 */
export function useChat(initialLocale: Locale, pagePath: string) {
  const [session, setSession] = useState<Session | null>(null);
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [mode, setMode] = useState<ModeId | undefined>();
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'failed' | 'expired'; session: Session } | null>(null);
  const [announce, setAnnounce] = useState('');
  const current = useRef<Session | null>(null);
  const generation = useRef(0);
  const abort = useRef<AbortController | null>(null);
  // Read when needed: changing page must not reload the chat or cut off an answer.
  const path = useRef(pagePath);
  useEffect(() => { path.current = pagePath; }, [pagePath]);

  const activate = useCallback((s: Session | null) => {
    current.current = s;
    setSession(s);
    saveSession(s);
  }, []);

  /** Stops whatever is running; anything it still returns is ignored. */
  const leave = useCallback(() => {
    generation.current += 1;
    abort.current?.abort();
    abort.current = null;
    setBusy(false);
    setLoading(false);
    setNotice(null);
    setAnnounce('');
    return generation.current;
  }, []);

  useEffect(() => () => { generation.current += 1; abort.current?.abort(); abort.current = null; }, []);

  const reset = useCallback((nextMode?: ModeId) => {
    leave();
    activate(null);
    setMessages([]);
    setMode(nextMode);
  }, [activate, leave]);

  const open = useCallback(async (saved: Session, savedMode?: ModeId) => {
    const turn = leave();
    setMessages([]);
    setMode(savedMode);
    setLoading(true);
    try {
      const tr = await api.transcript(saved);
      if (turn !== generation.current) return;
      activate({ conversationId: saved.conversationId, token: saved.token, locale: saved.locale });
      setLocale(saved.locale);
      setMessages(tr.messages.map((m) => ({
        id: m.id, role: m.role, content: m.content, sources: m.sources ?? undefined, cards: m.cards ?? undefined, feedback: m.feedback, status: 'done',
      })));
    } catch (err) {
      if (turn !== generation.current) return;
      if (gone(err)) {
        // Expired or deleted: nothing is left to open, so it leaves the list too.
        forgetThread(saved.conversationId);
        activate(null);
        setNotice({ kind: 'expired', session: saved });
      } else setNotice({ kind: 'failed', session: saved });
    } finally {
      if (turn === generation.current) setLoading(false);
    }
  }, [activate, leave]);

  /** Continues the conversation this browser had open, if any. */
  const resume = useCallback(() => {
    const saved = loadSession();
    if (saved) void open(saved);
  }, [open]);

  const ensureSession = useCallback(async (text: string) => {
    if (current.current) return current.current;
    const turn = generation.current;
    const started = await api.start(locale, path.current);
    const s: Session = { conversationId: started.conversationId, token: started.token, locale: started.locale };
    if (turn === generation.current) {
      activate(s);
      touchThread(s, text, mode);
    }
    return s;
  }, [activate, locale, mode]);

  const send = useCallback(async (text: string, options: { mode?: ModeId; regenerate?: boolean } = {}) => {
    const message = text.trim();
    if (!message || abort.current) return;
    const turn = generation.current;
    const area = options.mode ?? mode;
    const answerId = `local-${uid()}`;
    const patch = (fn: (m: ChatMessage) => ChatMessage) => {
      if (turn === generation.current) setMessages((ms) => ms.map((m) => (m.id === answerId ? fn(m) : m)));
    };
    const controller = new AbortController();
    abort.current = controller;
    setNotice(null);
    setBusy(true);
    setAnnounce('');
    setMessages((ms) => [...ms, { id: `local-${uid()}`, role: 'user', content: message }, { id: answerId, role: 'assistant', content: '', status: 'streaming' }]);
    let answer = '';
    try {
      const s = await ensureSession(message);
      if (turn !== generation.current) return;
      controller.signal.throwIfAborted();
      touchThread(s, message, area);
      for await (const ev of streamChat(s, message, path.current, controller.signal, { focus: area, regenerate: options.regenerate })) {
        if (turn !== generation.current) return;
        if (ev.type === 'meta') setLocale(ev.locale);
        else if (ev.type === 'delta') {
          answer += ev.text;
          patch((m) => ({ ...m, content: m.content + ev.text, activity: undefined }));
        } else if (ev.type === 'tool') patch((m) => ({ ...m, activity: ev.status === 'running' ? activityFor(ev.name, locale) : undefined }));
        else if (ev.type === 'card') patch((m) => ({ ...m, cards: [...(m.cards ?? []), ev.card] }));
        else if (ev.type === 'sources') patch((m) => ({ ...m, sources: ev.sources }));
        else if (ev.type === 'done') {
          patch((m) => ({ ...m, id: ev.messageId, status: 'done', activity: undefined }));
          setAnnounce(spoken(answer)); // once, when complete: reading every fragment would be noise
        } else if (ev.type === 'error') patch((m) => ({ ...m, error: ev.message, status: 'error', activity: undefined, pages: ev.pages, internal: ev.internal }));
      }
    } catch (err) {
      if (controller.signal.aborted) patch((m) => ({ ...m, status: 'done', stopped: true, activity: undefined }));
      else {
        if (gone(err) && current.current) { forgetThread(current.current.conversationId); activate(null); }
        patch((m) => ({ ...m, error: t(locale, err instanceof ApiError && err.status === 429 ? (err.code === 'conversation_limit' ? 'conversationFull' : 'rateLimited') : 'connectionLost'), status: 'error', activity: undefined }));
      }
    } finally {
      if (turn === generation.current) {
        setBusy(false);
        abort.current = null;
      }
    }
  }, [activate, ensureSession, locale, mode]);

  /** The last question, when it can be asked again: after a failure, a stop, or an answer that carried no card. */
  const last = messages.at(-1);
  const question = messages.at(-2);
  const canRepeat = !busy && last?.role === 'assistant' && question?.role === 'user' && !last.cards?.length;
  const repeat = () => {
    if (!canRepeat || !question) return;
    setMessages((ms) => ms.slice(0, -2));
    void send(question.content, { regenerate: true });
  };

  const append = (content: string, cards?: Card[]) => setMessages((ms) => [...ms, { id: `local-${uid()}`, role: 'assistant', content, cards, status: 'done' }]);

  /** Deletes a conversation from the server, then from this browser. Returns false when it still exists. */
  const erase = async (target: Session): Promise<boolean> => {
    try {
      await api.erase(target);
    } catch (err) {
      if (!gone(err)) return false;
    }
    forgetThread(target.conversationId);
    if (current.current?.conversationId === target.conversationId) reset();
    return true;
  };

  return {
    session, locale, setLocale, messages, mode, setMode, busy, loading, notice, announce, canRepeat,
    send, stop: () => abort.current?.abort(), repeat, reset, open, resume, erase, append, ensureSession,
  };
}
export type Chat = ReturnType<typeof useChat>;
