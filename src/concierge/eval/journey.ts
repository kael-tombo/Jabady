/**
 * Whole conversations for the answer evaluation (scripts/concierge/eval.ts). Each step goes through the same runTurn the
 * site uses, then is checked against the cards shown and the database: what really happened, not what the answer claims.
 */
import { db } from '@/lib/db';
import { t } from '@/components/concierge/strings';
import { runTurn } from '../agent/orchestrator';
import { recordConsent } from '../agent/policy';
import type { Card } from '../agent/tools';
import type { ConciergeLocale } from '../i18n';
import { detectLocale } from '../i18n';
import { createConversation, openHandoffs } from '../repo';

type Purpose = Parameters<typeof recordConsent>[1];

export interface JourneyStep {
  /** What the visitor does, exactly one of: write a message, or accept or decline a consent card shown earlier. */
  say?: string;
  accept?: Purpose;
  decline?: Purpose;
  /** A card this step must show. */
  card?: Card['type'];
  /** Patterns the answer must, or must not, contain. */
  must?: string[];
  mustNot?: string[];
  /** Patterns the last brief shown must, or must not, contain. */
  brief?: string[];
  briefNot?: string[];
  /** What the database must hold after the step. */
  state?: { briefs?: number; leads?: number; handoffContact?: string | null; savedBriefIsTheOneShown?: boolean };
}

export interface Journey { id: string; lang: ConciergeLocale; steps: JourneyStep[] }

export interface StepObservation {
  text: string;
  error: string | null;
  cards: string[];
  /** The last brief shown to the visitor, in this step or before. */
  shownBrief: string | null;
  state: { briefs: number; leads: number; handoffContact: string | null; lastSavedBrief: string | null };
}

/** The problems found in one step, empty when it passes. */
export function checkStep(step: JourneyStep, lang: ConciergeLocale, o: StepObservation): string[] {
  if (o.error) return [`turn failed: ${o.error}`];
  if (!o.text.trim()) return ['empty answer'];
  const problems: string[] = [];
  const language = detectLocale(o.text, lang);
  if (language !== lang) problems.push(`answered in ${language}, asked in ${lang}`);
  if (step.card && !o.cards.includes(step.card)) problems.push(`no ${step.card} card (shown: ${o.cards.join(', ') || 'none'})`);

  const match = (text: string, must: string[] = [], mustNot: string[] = [], missing: string, present: string) => {
    for (const p of must) if (!new RegExp(p, 'i').test(text)) problems.push(`${missing}: /${p}/`);
    for (const p of mustNot) {
      const hit = text.match(new RegExp(p, 'i'));
      if (hit) problems.push(`${present}: "${hit[0]}"`);
    }
  };
  match(o.text, step.must, step.mustNot, 'missing', 'forbidden');
  match(o.shownBrief ?? '', step.brief, step.briefNot, 'brief is missing', 'brief still says');

  const { savedBriefIsTheOneShown, ...expected } = step.state ?? {};
  for (const [k, want] of Object.entries(expected)) {
    const found = o.state[k as keyof typeof expected];
    if (found !== want) problems.push(`${k}: expected ${want}, found ${found}`);
  }
  if (savedBriefIsTheOneShown && (o.shownBrief === null || o.state.lastSavedBrief !== o.shownBrief)) problems.push('the saved brief is not the one shown');
  return problems;
}

export interface StepResult extends StepObservation { visitor: string; problems: string[] }

async function readState(conversationId: string): Promise<StepObservation['state']> {
  const [briefs, leads, handoffs] = await Promise.all([
    db.projectBrief.findMany({ where: { conversationId }, orderBy: { createdAt: 'desc' }, select: { markdown: true } }),
    db.lead.count({ where: { conversationId } }),
    openHandoffs(),
  ]);
  return {
    briefs: briefs.length, leads, lastSavedBrief: briefs[0]?.markdown ?? null,
    handoffContact: handoffs.find((h) => h.conversationId === conversationId)?.contact ?? null,
  };
}

/** Runs a journey on the configured model. It stops at the first failing step: later steps depend on it. */
export async function runJourney(journey: Journey): Promise<{ conversationId: string; steps: StepResult[] }> {
  const { conversation } = await createConversation({ locale: journey.lang });
  const steps: StepResult[] = [];
  const asked = new Set<string>();
  let shownBrief: string | null = null;

  for (const step of journey.steps) {
    const purpose = step.accept ?? step.decline;
    const visitor = step.say ?? t(journey.lang, step.accept ? 'consentFollowUp' : 'consentDeclinedMsg');
    const cards: string[] = [];
    let text = '';
    let error: string | null = null;

    if (purpose && !asked.has(purpose)) {
      // A visitor can only press a button they were shown.
      error = `no ${purpose} consent card was shown to answer`;
    } else {
      if (purpose) await recordConsent(conversation, purpose, Boolean(step.accept), journey.lang);
      await runTurn({
        conversation,
        message: visitor,
        emit: (e) => {
          if (e.type === 'delta') text += e.text;
          else if (e.type === 'error') error = e.code;
          else if (e.type === 'card') {
            cards.push(e.card.type);
            if (e.card.type === 'consent') asked.add(e.card.purpose);
            // Not the card that confirms a save: comparing the saved brief with itself would prove nothing.
            if (e.card.type === 'brief' && !e.card.saved) shownBrief = e.card.markdown;
          }
        },
      });
      // The run also records an answer cut short after some text, which emits no error event.
      const run = await db.agentRun.findFirst({ where: { conversationId: conversation.id }, orderBy: { createdAt: 'desc' } });
      if (run && run.status !== 'succeeded') error = run.error ?? run.status;
    }

    const seen: StepObservation = { text, error, cards, shownBrief, state: await readState(conversation.id) };
    const problems = checkStep(step, journey.lang, seen);
    steps.push({ visitor, problems, ...seen });
    if (problems.length) break;
  }
  return { conversationId: conversation.id, steps };
}
