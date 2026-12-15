import type { ModeId } from '@/concierge/modes';
import type { Locale, Session } from './client';

/**
 * The visitor's own list of conversations, kept in this browser only: there are no accounts. The messages stay on the
 * server, behind each conversation's token; this list is what lets the visitor find them again.
 */
export interface Thread extends Session { title: string; updatedAt: number; saved?: boolean; mode?: ModeId }

const KEY = 'jabady:conversations';
const MAX = 50;
const none: Thread[] = [];

const valid = (t: Partial<Thread> | null): t is Thread => Boolean(t) && typeof t!.conversationId === 'string' && typeof t!.token === 'string'
  && typeof t!.title === 'string' && typeof t!.updatedAt === 'number' && (t!.locale === 'en' || t!.locale === 'fr');

export function parseThreads(raw: string | null): Thread[] {
  try {
    const list: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(list) ? list.filter(valid) : [];
  } catch {
    return [];
  }
}

/** Adds or updates one conversation. Newest first; when the list is full the oldest unsaved one leaves it. */
export function withThread(list: Thread[], thread: Thread): Thread[] {
  const next = [thread, ...list.filter((t) => t.conversationId !== thread.conversationId)].sort((a, b) => b.updatedAt - a.updatedAt);
  while (next.length > MAX) {
    const drop = next.findLastIndex((t) => !t.saved);
    next.splice(drop < 1 ? next.length - 1 : drop, 1);
  }
  return next;
}

const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const searchThreads = (list: Thread[], query: string) => {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return list.filter((t) => words.every((w) => fold(t.title).includes(w)));
};

export const threadTitle = (text: string): string => {
  const line = text.trim().replace(/\s+/g, ' ');
  return line.length > 70 ? `${line.slice(0, 67).trimEnd()}…` : line;
};

let cachedRaw: string | null = null;
let cached: Thread[] = none;
const listeners = new Set<() => void>();

export function readThreads(): Thread[] {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return cached; /* private mode: this page view only */ }
  if (raw !== cachedRaw) { cachedRaw = raw; cached = parseThreads(raw); }
  return cached;
}
export const serverThreads = () => none;

function write(list: Thread[]) {
  cached = list;
  cachedRaw = JSON.stringify(list);
  try { localStorage.setItem(KEY, cachedRaw); } catch { cachedRaw = null; }
  listeners.forEach((f) => f());
}

export function subscribeThreads(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => { listeners.delete(onChange); window.removeEventListener('storage', onChange); };
}

/** Records activity. The title is set by the first message and then belongs to the visitor. */
export function touchThread(session: Session, text: string, mode?: ModeId) {
  const known = readThreads().find((t) => t.conversationId === session.conversationId);
  write(withThread(readThreads(), { ...known, ...session, title: known?.title ?? threadTitle(text), mode: mode ?? known?.mode, updatedAt: Date.now() }));
}
export function editThread(id: string, change: Partial<Pick<Thread, 'title' | 'saved'>>) {
  write(readThreads().map((t) => (t.conversationId === id ? { ...t, ...change } : t)));
}
export const forgetThread = (id: string) => write(readThreads().filter((t) => t.conversationId !== id));

export function transcriptMarkdown(title: string, messages: { role: string; content: string; sources?: { ref: number; title: string; url: string }[] }[], locale: Locale, origin = ''): string {
  const fr = locale === 'fr';
  const turns = messages.filter((m) => m.content).map((m) => {
    const sources = (m.sources ?? []).map((s) => `- [${s.ref}] ${s.title}${s.url.startsWith('/') ? ` (${origin}${s.url})` : ''}`);
    return `## ${m.role === 'user' ? (fr ? 'Vous' : 'You') : 'Jabady AI'}\n\n${m.content}${sources.length ? `\n\n${sources.join('\n')}` : ''}`;
  });
  const note = fr ? 'Réponses générées par une IA. À vérifier avec l’équipe Jabady avant toute décision.' : 'Answers written by an AI. Check them with the Jabady team before you decide anything.';
  return [`# ${title}`, `> ${note}`, ...turns].join('\n\n') + '\n';
}
