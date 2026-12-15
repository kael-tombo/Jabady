/**
 * Passages from the founder archive that the owner has approved for visitors, word for word.
 * Written by `npm run concierge:approve`, never by hand: the digest binds the approval to the exact
 * text, so an edited, expired or incomplete entry is left out and visitors simply do not see it.
 */
import { createHash } from 'node:crypto';
import { z } from 'zod';
import stored from '../../../knowledge/jabady/approved-passages.json';

export const approvedPassage = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  locale: z.enum(['en', 'fr']),
  title: z.string().trim().min(3),
  text: z.string().trim().min(20),
  /** A public page of this site that a visitor can open as the source. */
  url: z.string().regex(/^\/[^\s]*$/),
  digest: z.string(),
  approvedBy: z.string().trim().min(2),
  approvedOn: z.iso.date(),
  expiresOn: z.iso.date(),
}).strict();
export type ApprovedPassage = z.infer<typeof approvedPassage>;

export const passageDigest = (p: Pick<ApprovedPassage, 'locale' | 'title' | 'text' | 'url'>) =>
  createHash('sha256').update(JSON.stringify([p.locale, p.title, p.text, p.url])).digest('hex');

export function approvedPassages(entries: unknown[] = stored, today = new Date().toISOString().slice(0, 10)): ApprovedPassage[] {
  return entries.flatMap((entry) => {
    const p = approvedPassage.safeParse(entry);
    return p.success && p.data.digest === passageDigest(p.data) && p.data.approvedOn <= today && today < p.data.expiresOn ? [p.data] : [];
  });
}
