import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { modeIds, modes } from '@/concierge/modes';
import { turnContext } from '@/concierge/agent/prompt';
import { conciergeNav, mainNav } from '@/config/navigation';
import { routes } from '@/ecosystem/catalog';
import { isBilingualPage } from '@/lib/locale-pages';
import Markdown from './Markdown';
import { parseThreads, searchThreads, threadTitle, transcriptMarkdown, withThread, type Thread } from './threads';

const thread = (id: string, updatedAt: number, extra: Partial<Thread> = {}): Thread => ({ conversationId: id, token: 'token', locale: 'en', title: `Talk ${id}`, updatedAt, ...extra });

describe('conversation list', () => {
  it('ignores damaged storage instead of failing', () => {
    expect(parseThreads('not json')).toEqual([]);
    expect(parseThreads('{"a":1}')).toEqual([]);
    expect(parseThreads(JSON.stringify([thread('a', 1), { conversationId: 'b' }, null]))).toHaveLength(1);
  });
  it('keeps one entry per conversation, newest first', () => {
    const list = withThread(withThread([thread('a', 1)], thread('b', 2)), thread('a', 3, { title: 'Renamed' }));
    expect(list.map((x) => x.title)).toEqual(['Renamed', 'Talk b']);
  });
  it('drops the oldest unsaved conversation when full', () => {
    let list: Thread[] = [];
    for (let i = 0; i < 51; i++) list = withThread(list, thread(String(i), i, { saved: i === 0 }));
    expect(list).toHaveLength(50);
    expect(list.some((x) => x.conversationId === '0')).toBe(true);
    expect(list.some((x) => x.conversationId === '1')).toBe(false);
  });
  it('finds names without accents or case', () => {
    expect(searchThreads([thread('a', 1, { title: 'Évaluer notre maturité' }), thread('b', 2)], 'evaluer MATURITE')).toHaveLength(1);
  });
  it('shortens long first messages', () => {
    expect(threadTitle(`a  b\n${'word '.repeat(40)}`).length).toBeLessThanOrEqual(70);
  });
  it('exports both sides, the sources and the AI warning, and never a token', () => {
    const md = transcriptMarkdown('Title', [{ role: 'user', content: 'Q' }, { role: 'assistant', content: 'A [1]', sources: [{ ref: 1, title: 'Offers', url: '/offers' }] }], 'en', 'https://x.test');
    expect(md).toContain('## You\n\nQ');
    expect(md).toContain('[1] Offers (https://x.test/offers)');
    expect(md).toMatch(/written by an AI/);
    expect(md).not.toContain('token');
  });
});

describe('modes', () => {
  it('have complete English and French text, and links that exist in both languages', () => {
    expect(modes.map((m) => m.id)).toEqual([...modeIds]);
    for (const m of modes) {
      for (const pair of [m.name, m.helps, m.invite, ...m.questions, ...m.followUps]) expect(pair.every((x) => x.length > 3), m.id).toBe(true);
      for (const p of m.pages) expect(routes.includes(`/fr/${p.path}`) || isBilingualPage(`/${p.path}`), p.path).toBe(true);
      expect(turnContext({ visitorMessage: 'x', knowledge: '', locale: 'en', focus: m.id, restricted: false })).toContain(`<focus area="${m.id}">`);
    }
  });
  it('are the Concierge menu, first in the navigation', () => {
    expect(mainNav[0].href).toBe('/ai-concierge');
    expect(conciergeNav(true).children).toHaveLength(6);
    expect(routes).toContain('/fr/ai-concierge');
    expect(routes).not.toContain('/concierge');
  });
});

describe('answers', () => {
  const html = (text: string) => renderToStaticMarkup(<Markdown text={text} />);
  it('renders tables, including short rows', () => {
    const out = html('Options:\n| Option | Effort |\n|---|:--:|\n| **Pilot** | Low |\n| Full |\n\nAfter');
    expect(out.match(/<tr/g)).toHaveLength(3);
    expect(out).toContain('<strong');
    expect(out).toContain('<p>After</p>');
  });
  it('leaves a sentence with a bar alone', () => expect(html('a | b')).toBe('<div class="space-y-2.5"><p>a | b</p></div>'));
  it('highlights code without changing or executing it', () => {
    const out = html('```js\nconst a = "<img onerror=x>"; // note\n```');
    expect(out).toContain('>const</span>');
    expect(out).not.toContain('<img');
    expect(out.replace(/<[^>]+>/g, '')).toBe('const a = &quot;&lt;img onerror=x&gt;&quot;; // note');
  });
});
