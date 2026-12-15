/**
 * The central orchestrator: one bounded agent loop per visitor message.
 *
 *   input screening → retrieval → model (streamed) ⇄ policy-checked tools → persist
 *
 * Limits: maxSteps model calls, maxToolCallsPerTurn tool calls, output token
 * budget per call, request timeouts. One brain only: its failure is recorded, never substituted.
 *
 * Fail closed: every assistant message stored here is text a real model
 * streamed. When no model is configured or the model fails before writing
 * anything, the visitor gets an `error` event carrying interface copy (never a
 * `delta`), no assistant message is stored, and the visitor's own message is
 * kept so they can retry.
 */
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { conciergeConfig, costUsd } from '../config';
import { detectLocale, type ConciergeLocale } from '../i18n';
import { fenceUntrusted, screenInput } from '../security';
import { appendMessage, audit, history } from '../repo';
import { formatPassages, retrieve } from '../knowledge/retrieve';
import { providerChain } from '../llm';
import { ProviderClosedError, type LlmProvider, type RunTool, type StepResult, type ToolEffect, type ToolResult } from '../llm/types';
import type { SpecialistId } from '../specialists';
import { SYSTEM_PROMPT, turnContext } from './prompt';
import { availableToolSpecs, type Card } from './tools';
import { executeToolCall } from './policy';
import { CitationRegistry, relatedPages, sourcesForAnswer, type CitedPassage, type SourceLink } from './citations';

export type ConciergeEvent =
  | { type: 'meta'; runId: string; provider: string; model: string; locale: ConciergeLocale }
  | { type: 'delta'; text: string }
  | { type: 'tool'; name: string; status: string }
  | { type: 'card'; card: Card }
  | { type: 'sources'; sources: SourceLink[] }
  | { type: 'done'; messageId: string; unanswered: boolean; usage: { inputTokens: number; outputTokens: number } }
  | {
    type: 'error'; code: string; message: string;
    /** Pages of the site that match the question: search results, not an AI answer. */
    pages?: { title: string; url: string }[];
    /** The real reason, only while the owner tests on this machine (config.internalDev). */
    internal?: { reason: string; reopensAt: string | null };
  };

const UNANSWERED = /(don'?t|do not) have (verified |that |this )?information|not (able|in a position) to (find|confirm)|n'ai pas (cette |d'|l')?information|je ne dispose pas/i;

/** Interface copy for a failed turn. Sent as an error event, never as model output. */
const failureText: Record<ConciergeLocale, string> = {
  en: 'The assistant could not answer just now. Your message is saved. Try again, or send your request to the team.',
  fr: "L'assistant n'a pas pu répondre. Votre message est conservé. Réessayez, ou envoyez votre demande à l'équipe.",
};

const unavailableText: Record<ConciergeLocale, string> = {
  en: 'The assistant is unavailable right now. Your message is saved. You can send your request to the team instead, and they will reply.',
  fr: "L'assistant est indisponible pour le moment. Votre message est conservé. Vous pouvez envoyer votre demande à l'équipe, qui vous répondra.",
};

export interface TurnInput {
  conversation: { id: string; locale: string; pagePath: string | null };
  message: string;
  pagePath?: string;
  /** The area the visitor chose on the page. */
  focus?: SpecialistId;
  emit: (e: ConciergeEvent) => void;
  signal?: AbortSignal;
  backend?: string;
}

export async function runTurn(input: TurnInput): Promise<void> {
  const cfg = conciergeConfig();
  const started = Date.now();
  const { conversation, emit } = input;
  const locale = detectLocale(input.message, conversation.locale === 'fr' ? 'fr' : 'en');
  if (locale !== conversation.locale) await db.conversation.update({ where: { id: conversation.id }, data: { locale } });

  const screen = screenInput(input.message);
  if (screen.flagged) await audit(`visitor:${conversation.id}`, 'input.flagged', conversation.id, { reasons: screen.reasons });

  const prior = await history(conversation.id, cfg.llm.historyWindow);
  // "Try again" sends the same message after a turn that stored no answer: it is the same message, not a second one.
  const last = prior[prior.length - 1];
  if (last?.role === 'user' && last.content === input.message) prior.pop();
  else await appendMessage({ conversationId: conversation.id, role: 'user', content: input.message });

  // Retrieval before the first model call: grounded context at no extra model round trip. It also runs when no model
  // is available, so the visitor still gets the pages that match.
  const retrieval = await retrieve(input.message);
  const pages = relatedPages(retrieval.passages);

  const providers = providerChain();
  if (!providers.length) {
    await audit('system', 'llm.unavailable', conversation.id, { reason: 'no model provider configured' });
    emit({ type: 'error', code: 'model_unavailable', message: unavailableText[locale], pages });
    return;
  }

  // formatPassages numbers these 1..n in the same order.
  const citations = new CitationRegistry();
  const sources = new Map<number, CitedPassage>(citations.assign(retrieval.passages).map((p) => [p.ref, p]));

  const run = await db.agentRun.create({
    data: {
      conversationId: conversation.id, backend: input.backend ?? 'nextjs', provider: providers[0].id, model: providers[0].model,
      retrievalMs: retrieval.ms, retrievalScore: retrieval.topScore,
    },
  });

  const system = SYSTEM_PROMPT;
  const userTurn = turnContext({
    visitorMessage: fenceUntrusted(input.message),
    knowledge: formatPassages(retrieval.passages),
    locale,
    pagePath: input.pagePath ?? conversation.pagePath,
    focus: input.focus,
    restricted: screen.flagged,
  });
  const historyMessages = [...prior, { role: 'user' as const, content: userTurn }];
  const specs = availableToolSpecs();

  let text = '';
  let firstTokenMs: number | null = null;
  let steps = 0;
  let toolCalls = 0;
  const usage = { inputTokens: 0, outputTokens: 0 };
  /** Null once any step ran on a model without a known price: an unknown cost is not zero. */
  let cost: number | null = 0;
  const cards: Card[] = [];
  let used: LlmProvider | null = null;
  /** The model the provider says answered (it can differ from the requested one after a server-side fallback). */
  let answeredBy: string | null = null;
  let failure: string | null = null;
  /** The provider is closed for a while, so the visitor is told "later", not "try again". */
  let closed = false;
  let reopensAt: string | null = null;

  /** Cards and passages from tools the provider ran itself (CENTRAL-BRAIN), shown as they arrive. */
  const onEffect = (e: ToolEffect) => {
    emit({ type: 'tool', name: e.tool, status: e.status });
    if (e.card) addCard(e.card as Card);
    for (const s of (e.sources ?? []) as CitedPassage[]) sources.set(s.ref, s);
  };

  const onText = (delta: string) => {
    if (firstTokenMs === null) firstTokenMs = Date.now() - started;
    text += delta;
    emit({ type: 'delta', text: delta });
  };

  /** Two actions can need the same consent: the visitor is asked once. */
  const addCard = (card: Card) => {
    if (card.type === 'consent' && cards.some((c) => c.type === 'consent' && c.purpose === card.purpose)) return;
    cards.push(card);
    emit({ type: 'card', card });
  };

  const runTool: RunTool = async (call) => {
    toolCalls += 1;
    if (toolCalls > cfg.llm.maxToolCallsPerTurn) {
      return { id: call.id, content: 'Tool call limit for this turn reached. Answer with what you have.', isError: true };
    }
    emit({ type: 'tool', name: call.name, status: 'running' });
    const r = await executeToolCall(call, { conversationId: conversation.id, locale, runId: run.id, citations }, { restricted: screen.flagged });
    emit({ type: 'tool', name: call.name, status: r.status });
    if (r.card) addCard(r.card);
    for (const s of r.sources ?? []) sources.set(s.ref, s);
    return { id: call.id, content: r.modelContent, isError: r.isError };
  };

  providerLoop: for (const provider of providers) {
    const session = provider.createSession({
      system, history: historyMessages, tools: specs, maxTokens: cfg.llm.maxOutputTokens,
      turn: { conversationId: conversation.id, runId: run.id, restricted: screen.flagged },
      runTool,
    });
    used = provider;
    emit({ type: 'meta', runId: run.id, provider: provider.id, model: provider.model, locale });
    try {
      while (steps < cfg.llm.maxSteps) {
        steps += 1;
        const before = text.length;
        const result: StepResult = await session.step(onText, input.signal, onEffect);
        answeredBy = result.model;
        toolCalls += result.toolCallsRun ?? 0;
        usage.inputTokens += result.usage.inputTokens;
        usage.outputTokens += result.usage.outputTokens;
        const stepCost = costUsd(result.model, result.usage.inputTokens, result.usage.outputTokens);
        cost = cost === null || stepCost === null ? null : cost + stepCost;

        if (result.stop === 'refusal') break providerLoop;
        if (result.stop === 'max_tokens' && result.toolCalls.length) {
          failure = 'max_tokens during tool call';
          break providerLoop; // a truncated tool input must never run
        }
        if (!result.toolCalls.length) break providerLoop;
        if (text.length > before) onText('\n\n');

        const results: ToolResult[] = [];
        for (const call of result.toolCalls) results.push(await runTool(call));
        session.addToolResults(results);
      }
      if (steps >= cfg.llm.maxSteps) failure = text ? null : 'step limit reached';
      break;
    } catch (err) {
      if (input.signal?.aborted) {
        failure = 'cancelled';
        break;
      }
      if (err instanceof ProviderClosedError) {
        closed = true;
        reopensAt = err.reopensAt;
      }
      failure = err instanceof Error ? err.message : String(err);
      break;
    }
  }

  const finishRun = (status: 'succeeded' | 'failed' | 'cancelled') => db.agentRun.update({
    where: { id: run.id },
    data: {
      provider: used?.id ?? providers[0].id, model: answeredBy ?? used?.model ?? providers[0].model,
      status, steps, inputTokens: usage.inputTokens, outputTokens: usage.outputTokens, costUsd: cost,
      firstTokenMs, latencyMs: Date.now() - started, error: failure?.slice(0, 500), finishedAt: new Date(),
    },
  });

  if (!text.trim()) {
    // Nothing came from the model. Say so plainly; store no assistant message.
    failure = failure ?? 'empty answer';
    await finishRun(failure === 'cancelled' ? 'cancelled' : 'failed');
    await audit('system', 'llm.failed', run.id, { error: failure.slice(0, 300) });
    if (failure !== 'cancelled') emit({
      type: 'error',
      code: closed ? 'model_unavailable' : 'model_failed',
      message: (closed ? unavailableText : failureText)[locale],
      pages,
      ...(cfg.internalDev ? { internal: { reason: failure, reopensAt } } : {}),
    });
    return;
  }

  const sourceList = sourcesForAnswer(text, [...sources.values()]);
  if (sourceList.length && !failure) emit({ type: 'sources', sources: sourceList });

  const unanswered = UNANSWERED.test(text) || (retrieval.passages.length === 0 && sources.size === 0);
  const message = await appendMessage({
    conversationId: conversation.id,
    role: 'assistant',
    content: text.trim(),
    sources: sourceList as unknown as Prisma.InputJsonValue,
    cards: cards.length ? (cards as unknown as Prisma.InputJsonValue) : undefined,
    unanswered,
  });

  await finishRun(failure === 'cancelled' ? 'cancelled' : failure ? 'failed' : 'succeeded');

  emit({ type: 'done', messageId: message.id, unanswered, usage });
}
