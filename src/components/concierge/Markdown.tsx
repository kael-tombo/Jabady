'use client';

import { Fragment, type ReactNode } from 'react';
import type { Source } from './client';

/**
 * A deliberately small Markdown renderer that builds React elements and never
 * injects HTML: model output cannot execute script or add attributes. Links are
 * limited to http(s) and site-relative URLs. Citations like [2] become links to
 * the matching source.
 */

const SAFE_URL = /^(https?:\/\/|\/(?!\/))/i;

function inline(text: string, sources: Source[] | undefined, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  // order matters: code, links, bold, italic, citations
  const re = /(`[^`]+`)|(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*|_([^_]+)_)|(\[(\d{1,2})\])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1]) out.push(<code key={key} className="rounded bg-paper-2 px-1 py-0.5 font-mono text-[0.85em]">{m[1].slice(1, -1)}</code>);
    else if (m[2]) {
      const href = m[4];
      out.push(SAFE_URL.test(href)
        ? <a key={key} href={href} className="text-accent-ink underline underline-offset-2" {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer nofollow' })}>{m[3]}</a>
        : m[3]);
    } else if (m[5]) out.push(<strong key={key} className="font-semibold text-ink">{m[6]}</strong>);
    else if (m[7]) out.push(<em key={key}>{m[8] ?? m[9]}</em>);
    else if (m[10]) {
      const ref = Number(m[11]);
      const src = sources?.find((s) => s.ref === ref);
      out.push(src
        ? <a key={key} {...(src.url.startsWith('/') ? { href: src.url } : {})} title={src.title} className="ml-0.5 align-super font-mono text-[0.7em] text-accent-ink no-underline hover:underline">[{ref}]</a>
        : <span key={key} className="align-super font-mono text-[0.7em] text-mist">[{ref}]</span>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Markdown({ text, sources }: { text: string; sources?: Source[] }) {
  const blocks: ReactNode[] = [];
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]);
      i++;
      blocks.push(<pre key={k++} className="overflow-x-auto rounded-md bg-ink p-3 font-mono text-[0.8rem] leading-relaxed text-white/90"><code>{body.join('\n')}</code></pre>);
      continue;
    }
    if (/^\s*([-*•]|\d+[.)])\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]/.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*•]|\d+[.)])\s+/, ''));
      const List = ordered ? 'ol' : 'ul';
      blocks.push(
        <List key={k++} className={ordered ? 'list-decimal space-y-1 pl-5' : 'space-y-1 pl-4 [&>li]:relative [&>li]:before:absolute [&>li]:before:-left-3.5 [&>li]:before:top-[0.7em] [&>li]:before:h-px [&>li]:before:w-2 [&>li]:before:bg-accent-ink'}>
          {items.map((it, j) => <li key={j}>{inline(it, sources, `${k}-${j}`).map((n, x) => <Fragment key={x}>{n}</Fragment>)}</li>)}
        </List>,
      );
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      blocks.push(<p key={k++} className="mt-1 font-semibold text-ink">{inline(h[2], sources, `h${k}`)}</p>);
      i++;
      continue;
    }
    if (line.startsWith('> ')) {
      blocks.push(<p key={k++} className="border-l-2 border-accent-ink/40 pl-3 text-slate">{inline(line.slice(2), sources, `q${k}`)}</p>);
      i++;
      continue;
    }
    if (!line.trim()) {
      i++;
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(```|#{1,4}\s|>\s|\s*([-*•]|\d+[.)])\s+)/.test(lines[i])) para.push(lines[i++]);
    blocks.push(<p key={k++}>{inline(para.join(' '), sources, `p${k}`)}</p>);
  }
  return <div className="space-y-2.5">{blocks}</div>;
}
