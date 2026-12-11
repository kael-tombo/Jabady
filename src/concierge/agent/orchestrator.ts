/**
 * The central orchestrator: one bounded agent loop per visitor message.
 *
 *   input screening → retrieval → model (streamed) ⇄ policy-checked tools → persist
 *
 * Limits: maxSteps model calls, maxToolCallsPerTurn tool calls, output token
 * budget per call, request timeouts, provider fallback only before any output.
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
import { formatPassages, retrieve, type Passage } from '../knowledge/retrieve';
import { providerChain } from '../llm';
import { ProviderUnavailableError, type LlmProvider, type StepResult, type ToolEffect, type ToolResult } from '../llm/types';
import { SYSTEM_PROMPT, turnContext } from './prompt';
import { toolSpecs, type Card } from './tools';
import { executeToolCall } from './policy';

export type ConciergeEvent =
  | { type: 'meta'; runId: string; provider: string; model: string; locale: ConciergeLocale }
  | { type: 'delta'; text: string }
  | { type: 'tool'; name: string; status: string }
  | { type: 'card'; card: Card }
  | { type: 'sources'; sources: { ref: number; title: string; url: string; collection: string }[] }
  | { type: 'done'; messageId: string; unanswered: boolean; usage: { inputTokens: number; outputTokens: number } }
  | { type: 'error'; code: string; message: string };

const UNANSWERED = /(don'?t|do not) have (verified |that |this )?information|not (able|in a position) to (find|confirm)|n'ai pas (cette |d'|l')?information|je ne dispose pas/i;

/** Interface copy for a failed turn. Sent as an error event, never as model output. */
const failureText: Record<ConciergeLocale, string> = {
  en: 'The assistant could not answer just now. Your message is saved: please try again, or use the contact form at /contact.',
  fr: "L'assistant n'a pas pu répondre pour le moment. Votre message est conservé : réessayez, ou utilisez le formulaire de contact sur /contact.",
};

const unavailableText: Record<ConciergeLocale, string> = {
  en: 'The assistant is unavailable at the moment. Your message is saved: please try again later, or use the contact form at /contact.',
  fr: "L'assistant est indisponible pour le moment. Votre message est conservé : réessayez plus tard, ou utilisez le formulaire de contact sur /contact.",
};

export interface TurnInput {
  conversation: { id: string; locale: string; pagePath: string | null };
  message: string;
  pagePath?: string;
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
  await appendMessage({ conversationId: conversation.id, role: 'user', content: input.message });

  const providers = providerChain();
  if (!providers.length) {
    await audit('system', 'llm.unavailable', conversation.id, { reason: 'no model provider configured' });
    emit({ type: 'error', code: 'model_unavailable', message: unavailableText[locale] });
    return;
  }

  // Retrieval before the first model call: grounded context at no extra model round trip.
  const retrieval = await retrieve(input.message);
  const sources = new Map<string, Passage>(retrieval.passages.map((p) => [p.id, p]));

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
    restricted: screen.flagged,
  });
  const historyMessages = [...prior, { role: 'user' as const, content: userTurn }];
  const specs = toolSpecs();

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

  /** Cards and passages from tools the provider ran itself (CENTRAL-BRAIN), shown as they arrive. */
  const onEffect = (e: ToolEffect) => {
    emit({ type: 'tool', name: e.tool, status: e.status });
    if (e.card) {
      cards.push(e.card as Card);
      emit({ type: 'card', card: e.card as Card });
    }
    for (const s of (e.sources ?? []) as Passage[]) sources.set(s.id, s);
  };

  const onText = (delta: string) => {
    if (firstTokenMs === null) firstTokenMs = Date.now() - started;
    text += delta;
    emit({ type: 'delta', text: delta });
  };

  providerLoop: for (const provider of providers) {
    const session = provider.createSession({
      system, history: historyMessages, tools: specs, maxTokens: cfg.llm.maxOutputTokens,
      turn: { conversationId: conversation.id, runId: run.id, restricted: screen.flagged },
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
        for (const call of result.toolCalls) {
          toolCalls += 1;
          if (toolCalls > cfg.llm.maxToolCallsPerTurn) {
            results.push({ id: call.id, content: 'Tool call limit for this turn reached. Answer with what you have.', isError: true });
            continue;
          }
          emit({ type: 'tool', name: call.name, status: 'running' });
          const r = await executeToolCall(call, { conversationId: conversation.id, locale, runId: run.id }, { restricted: screen.flagged });
          emit({ type: 'tool', name: call.name, status: r.status });
          if (r.card) {
            cards.push(r.card);
            emit({ type: 'card', card: r.card });
          }
          for (const s of r.sources ?? []) sources.set(s.id, s);
          results.push({ id: call.id, content: r.modelContent, isError: r.isError });
        }
        session.addToolResults(results);
      }
      if (steps >= cfg.llm.maxSteps) failure = text ? null : 'step limit reached';
      break;
    } catch (err) {
      if (input.signal?.aborted) {
        failure = 'cancelled';
        break;
      }
      // Fall back to the next provider only if nothing was streamed yet.
      if (err instanceof ProviderUnavailableError && !text && err.retryable) {
        await audit('system', 'llm.fallback', run.id, { from: provider.id, error: err.message.slice(0, 300) });
        steps = 0;
        continue;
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
    if (failure !== 'cancelled') emit({ type: 'error', code: 'model_failed', message: failureText[locale] });
    return;
  }

  // Cited sources first, then the rest of the evidence, de-duplicated by page.
  const byUrl = new Map<string, { ref: number; title: string; url: string; collection: string }>();
  [...sources.values()].forEach((p) => {
    if (!byUrl.has(p.url)) byUrl.set(p.url, { ref: byUrl.size + 1, title: p.title, url: p.url, collection: p.collection });
  });
  const sourceList = [...byUrl.values()].slice(0, 6);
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
