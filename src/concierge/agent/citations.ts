/**
 * Citation numbers. The model cites passages as [n], so n must mean the same passage in the <knowledge> block, in
 * every tool result of the turn, and in the source list the visitor clicks. One registry per turn hands them out.
 */
import type { Passage } from '../knowledge/retrieve';

export type CitedPassage = Passage & { ref: number };
export interface SourceLink { ref: number; title: string; url: string; collection: string }

const MAX_UNCITED_SOURCES = 6;

export class CitationRegistry {
  private readonly refs = new Map<string, number>();
  private next: number;

  /** `from` and `known` let a tool call served by another request continue the numbering of its turn. */
  constructor(from = 1, known: CitedPassage[] = []) {
    this.next = from;
    for (const p of known) {
      this.refs.set(p.id, p.ref);
      this.next = Math.max(this.next, p.ref + 1);
    }
  }

  assign(passages: Passage[]): CitedPassage[] {
    return passages.map((p) => {
      const ref = this.refs.get(p.id) ?? this.next++;
      this.refs.set(p.id, ref);
      return { ...p, ref };
    });
  }
}

/** Pages of the site that match the question, best first, once each. Shown when the AI cannot answer. */
export function relatedPages(passages: Passage[], max = 3): { title: string; url: string }[] {
  const seen = new Set<string>();
  return passages.filter((p) => !seen.has(p.url) && seen.add(p.url)).slice(0, max).map(({ title, url }) => ({ title, url }));
}

/** The [n] markers in an answer. A markdown link such as [1](/x) is a link, not a citation. */
export function citedRefs(text: string): Set<number> {
  return new Set([...text.matchAll(/\[(\d{1,2})\](?!\()/g)].map((m) => Number(m[1])));
}

/**
 * The sources shown with an answer: exactly the passages it cites, under the numbers it used. An answer that cites
 * nothing lists the evidence it was given instead, once per page.
 */
export function sourcesForAnswer(text: string, passages: CitedPassage[]): SourceLink[] {
  const link = ({ ref, title, url, collection }: CitedPassage): SourceLink => ({ ref, title, url, collection });
  const cited = citedRefs(text);
  const used = passages.filter((p) => cited.has(p.ref)).sort((a, b) => a.ref - b.ref);
  if (used.length) return used.map(link);
  const seen = new Set<string>();
  return passages.filter((p) => !seen.has(p.url) && seen.add(p.url)).slice(0, MAX_UNCITED_SOURCES).map(link);
}
