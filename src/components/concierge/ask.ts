import type { ModeId } from '@/concierge/modes';

/** Without the chat service, the Concierge page guides by topic and searches the public pages instead. */
export const chatEnabled = process.env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true';

export const conciergePath = (fr: boolean) => `${fr ? '/fr' : ''}/ai-concierge`;
export const modeUrl = (fr: boolean, mode: ModeId) => `${conciergePath(fr)}${chatEnabled ? '?mode=' : '#'}${mode}`;
export const searchUrl = (fr: boolean, question: string) => `${conciergePath(fr)}?q=${encodeURIComponent(question.slice(0, 240))}#search`;

export interface Ask { prompt: string; mode?: ModeId }

/**
 * A question typed on another page, sent as soon as the Concierge page opens. It travels in memory, not in the
 * address: a link someone else wrote can fill in a question (?q=) but never send one.
 */
let waiting: Ask | null = null;
export const leaveAsk = (ask: Ask) => { waiting = ask; };
export const takeAsk = () => { const ask = waiting; waiting = null; return ask; };
