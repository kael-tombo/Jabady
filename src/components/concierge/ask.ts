import type { SpecialistId } from '@/concierge/specialists';

/** A question asked from a page, for the chat panel to send as soon as it is connected. */
export interface Ask { id: number; prompt: string; focus?: SpecialistId }

export const ASK_EVENT = 'jabady:ask';
/** Without the chat service, questions go to the read-only guide at /concierge instead. */
export const chatEnabled = process.env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true';
export const guideUrl = (fr: boolean, prompt: string) => `${fr ? '/fr' : ''}/concierge?q=${encodeURIComponent(prompt.slice(0, 240))}`;

let count = 0;
export function askJabady(prompt: string, focus?: SpecialistId) {
  count += 1;
  window.dispatchEvent(new CustomEvent<Ask>(ASK_EVENT, { detail: { id: count, prompt, focus } }));
}
