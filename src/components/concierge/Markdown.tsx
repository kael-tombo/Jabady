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

const KEYWORDS = new Set('abstract and as async await break case catch class const continue def default delete do elif else enum except export extends false finally for from function if implements import in interface is lambda let new none not null or package pass private public raise return select self static struct super switch this throw true try type undefined var void where while with yield'.split(' '));

/** Comments, strings, numbers and keywords: enough to read a short example, without a highlighting library. */
export function highlight(code: string): ReactNode[] {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|--[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(\d[\w.]*)\b|\b([A-Za-z_]\w*)\b/g;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    const color = m[1] ? 'text-[#9fb0c6] italic' : m[2] ? 'text-[#f3cf8e]' : m[3] ? 'text-[#b9a5ff]' : KEYWORDS.has(m[4]?.toLowerCase()) ? 'text-[#5fe3e6]' : '';
    if (!color) continue;
    if (m.index > last) out.push(code.slice(last, m.index));
    out.push(<span key={m.index} className={color}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
const isRule = (row: string | undefined) => Boolean(row?.includes('|') && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(row));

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
      blocks.push(<pre key={k++} tabIndex={0} className="overflow-x-auto rounded-md border border-line bg-[#081426] p-3 font-mono text-[0.8rem] leading-relaxed text-[#e6edf7]"><code>{highlight(body.join('\n'))}</code></pre>);
      continue;
    }
    if (line.includes('|') && isRule(lines[i + 1])) {
      const head = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) rows.push(cells(lines[i++]));
      const key = k++;
      blocks.push(
        <div key={key} tabIndex={0} role="group" aria-label={head.join(', ')} className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-[0.92em]">
            <thead><tr>{head.map((c, x) => <th key={x} scope="col" className="border-b-2 border-line-strong py-2 pr-4 align-bottom font-semibold text-ink">{inline(c, sources, `t${key}h${x}`)}</th>)}</tr></thead>
            <tbody>{rows.map((row, y) => <tr key={y}>{head.map((_, x) => <td key={x} className="border-b border-line py-2 pr-4 align-top">{inline(row[x] ?? '', sources, `t${key}r${y}c${x}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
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
    while (i < lines.length && lines[i].trim() && !(lines[i].includes('|') && isRule(lines[i + 1])) && !/^(```|#{1,4}\s|>\s|\s*([-*•]|\d+[.)])\s+)/.test(lines[i])) para.push(lines[i++]);
    blocks.push(<p key={k++}>{inline(para.join(' '), sources, `p${k}`)}</p>);
  }
  return <div className="space-y-2.5">{blocks}</div>;
}
