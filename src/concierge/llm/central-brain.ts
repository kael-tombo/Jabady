/**
 * CENTRAL-BRAIN as the concierge's brain (ADR-0002). One visitor turn is one CENTRAL-BRAIN run of the
 * `jabady-concierge-turn` workflow: the platform routes it to a commercial model, runs the tool loop, and calls
 * Jabady's tools back over signed HTTP (src/app/api/v1/brain/tool), where the same policy as the direct path
 * decides. Text streams from the run's `agent.text` events.
 *
 * Honest by construction: the model reported is the one the platform says it routed to (attempt.started), usage
 * comes from the run, and a run that fails is a failure, never a substitute answer.
 */
import { conciergeConfig } from '../config';
import { BrainClient, BrainError, type BrainTierMode } from '../brain/client';
import { BRAIN_AGENT_TIER, BRAIN_DEFINITION_VERSION, BRAIN_WORKFLOW_ID } from '../brain/definitions';
import { readEffects } from '../brain/effects';
import { ProviderClosedError, ProviderUnavailableError, type LlmProvider, type LlmSession, type StepResult, type ToolEffect } from './types';

export function brainClient(): BrainClient | null {
  const cfg = conciergeConfig().centralBrain;
  if (cfg.problem) return null;
  return new BrainClient({ baseUrl: cfg.baseUrl, apiKey: cfg.apiKey });
}

export function centralBrainProvider(): LlmProvider {
  return {
    id: 'central-brain',
    /** The workflow, not a model: the platform picks the model per its routing config and reports it per run. */
    model: `${BRAIN_WORKFLOW_ID}@v${BRAIN_DEFINITION_VERSION}`,
    available: () => conciergeConfig().centralBrain.problem === null,
    createSession({ history, turn }): LlmSession {
      const client = brainClient();
      let used = false;
      return {
        async step(onText, signal, onEffect): Promise<StepResult> {
          if (!client) throw new ProviderUnavailableError('CENTRAL-BRAIN is not configured', 'central-brain', false);
          if (!turn) throw new ProviderUnavailableError('CENTRAL-BRAIN needs the turn reference', 'central-brain', false);
          // The platform runs the whole tool loop in one run: a second step would start a second answer.
          if (used) return { text: '', toolCalls: [], stop: 'end', usage: { inputTokens: 0, outputTokens: 0 }, model: 'unknown' };
          used = true;
          return runTurn(client, history, turn, onText, signal, onEffect);
        },
        addToolResults() {
          /* tools already ran inside the run */
        },
      };
    },
  };
}

/**
 * The platform holds a run while every permitted route is closed and says for how long (step.deferred). When that is
 * longer than the visitor's turn may last, the reason is returned so the turn can end now instead of timing out.
 */
export function deferredPastDeadline(data: Record<string, unknown>, remainingMs: number): string | null {
  const seconds = Number(data.seconds);
  if (!Number.isFinite(seconds) || seconds * 1000 <= remainingMs) return null;
  return String(data.reason ?? `no route for ${seconds} s`);
}

/** A route that opens within this time is worth a visitor's wait. Past it, they are told now. */
const ROUTE_WAIT_SECONDS = 10;

/**
 * Why no model can take the turn now, or null when one can. Asked before the run starts, because the platform does not
 * always record a deferral: with its model runtime down, a run sat silent until the visitor's turn timed out.
 */
export function closedRoute(mode: BrainTierMode | null): string | null {
  if (!mode || mode.available !== false) return null;
  if (typeof mode.waitSeconds === 'number' && mode.waitSeconds <= ROUTE_WAIT_SECONDS) return null;
  return mode.reason ?? 'no model route is open';
}

/** Null when the platform cannot be asked: starting the run then reports the real problem. */
export async function attendedRoute(client: BrainClient, signal?: AbortSignal): Promise<BrainTierMode | null> {
  const quick = AbortSignal.timeout(5_000);
  return client.attendedRoute(BRAIN_AGENT_TIER, signal ? AbortSignal.any([signal, quick]) : quick).catch(() => null);
}

/** When the first closed route opens again, if the platform's reason says so. */
export function reopensAt(reason: string): string | null {
  const times = [...reason.matchAll(/reopens (\d{4}-\d{2}-\d{2}T[\d:.]+Z)/g)].map((m) => m[1]);
  return times.sort()[0] ?? null;
}

async function runTurn(
  client: BrainClient,
  history: { role: string; content: string }[],
  turn: { conversationId: string; runId: string; restricted: boolean },
  onText: (delta: string) => void,
  signal: AbortSignal | undefined,
  onEffect: ((e: ToolEffect) => void) | undefined,
): Promise<StepResult> {
  const timeoutMs = conciergeConfig().llm.requestTimeoutMs;
  const deadline = Date.now() + timeoutMs;
  const abort = AbortSignal.any([AbortSignal.timeout(timeoutMs), ...(signal ? [signal] : [])]);
  const prior = history.slice(0, -1);
  const current = history[history.length - 1]?.content ?? '';

  const closed = closedRoute(await attendedRoute(client, abort));
  if (closed) throw new ProviderClosedError(`CENTRAL-BRAIN has no open route: ${closed}`, 'central-brain', reopensAt(closed));

  let runId: string;
  try {
    ({ id: runId } = await client.startRun(
      {
        workflow: { id: BRAIN_WORKFLOW_ID, version: BRAIN_DEFINITION_VERSION },
        tenant: turn.conversationId,
        // correlationId comes back on every tool call: Jabady's run id, and whether this turn may only read.
        input: { correlationId: `${turn.runId}${turn.restricted ? ':restricted' : ''}`, history: prior, turn: current },
        attended: true,
      },
      `jabady-turn-${turn.runId}`,
      abort,
    ));
  } catch (err) {
    throw new ProviderUnavailableError(err instanceof Error ? err.message : String(err), 'central-brain', false);
  }

  let text = '';
  let model: string | null = null;
  let toolCallsRun = 0;
  const seen = new Set<string>();
  const flushEffects = async () => {
    for (const e of await readEffects(turn.runId, seen)) onEffect?.(e);
  };

  try {
    for await (const ev of client.streamRunEvents(runId, abort)) {
      if (ev.type === 'attempt.started' && typeof ev.data.model === 'string') model = `${String(ev.data.runtime ?? 'unknown')}/${ev.data.model}`;
      else if (ev.type === 'agent.text' && typeof ev.data.text === 'string' && ev.data.text) {
        text += ev.data.text;
        onText(ev.data.text);
      } else if (ev.type === 'agent.tool') {
        toolCallsRun += 1;
        await flushEffects();
      } else if (ev.type === 'step.deferred') {
        const reason = deferredPastDeadline(ev.data, deadline - Date.now());
        if (reason) {
          await client.cancelRun(runId, 'no route in time for this turn').catch(() => {});
          throw new ProviderClosedError(`CENTRAL-BRAIN deferred the run: ${reason}`, 'central-brain', reopensAt(reason));
        }
      } else if (ev.type === 'route.refused') {
        throw new ProviderUnavailableError(`CENTRAL-BRAIN refused to route: ${String(ev.data.reason ?? 'no permitted route')}`, 'central-brain', false);
      }
    }
  } catch (err) {
    if (abort.aborted) {
      await client.cancelRun(runId, signal?.aborted ? 'visitor cancelled' : 'turn timed out').catch(() => {});
      if (signal?.aborted) throw err;
      throw new Error(`CENTRAL-BRAIN run ${runId} timed out after ${timeoutMs} ms`);
    }
    throw err instanceof BrainError && !text ? new ProviderUnavailableError(err.message, 'central-brain', false) : err;
  }
  await flushEffects();

  const view = await client.getExecutionStatus(runId);
  const usage = { inputTokens: view.usage.inputTokens, outputTokens: view.usage.outputTokens };
  if (view.status !== 'succeeded') {
    const reason = `CENTRAL-BRAIN run ${runId} ${view.status}${view.error ? `: ${view.error}` : ''}`;
    if (!text) throw new ProviderUnavailableError(reason, 'central-brain', false);
    throw new Error(reason);
  }
  return { text, toolCalls: [], stop: 'end', usage, model: model ?? 'unknown', toolCallsRun };
}
