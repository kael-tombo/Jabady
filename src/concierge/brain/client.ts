/**
 * Jabady's adapter for the CENTRAL-BRAIN product API (ADR-0002, API_MCP_INTEGRATION_CONTRACT.md).
 *
 * Only operations the platform genuinely supports are here:
 *   healthCheck        GET  /ready                    (database reachable)
 *   getCapabilities    GET  /v1/execution-modes + /v1/runtimes
 *   discoverModels     the routes in /v1/runtimes (the models this project may be routed to)
 *   startRun           POST /v1/runs                  (Idempotency-Key required)
 *   streamRunEvents    GET  /v1/runs/:id/events       (SSE; text arrives as agent.text chunks)
 *   getExecutionStatus GET  /v1/runs/:id
 *   cancelRun          POST /v1/runs/:id/cancel
 *   register*          PUT  /v1/agents|workflows|tools (definitions, used by brain-sync)
 *
 * Deliberately absent: a per-call structured-output or completion endpoint. CENTRAL-BRAIN has neither. Structured
 * output is a property of a registered agent (output.format=json + schema), and tools are registered definitions
 * called back over signed HTTP, not passed per request.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

export class BrainError extends Error {
  constructor(message: string, readonly status: number | null) {
    super(message);
    this.name = 'BrainError';
  }
}

export type BrainRunStatus = 'running' | 'waiting_approval' | 'succeeded' | 'failed' | 'cancelled' | 'dead';
export interface BrainRunView {
  id: string;
  tenant: string;
  status: BrainRunStatus | string;
  error: string | null;
  usage: { inputTokens: number; outputTokens: number; costUsd: number | null };
  steps: { stepId: string; status: string; attempts: number; output: unknown; error: string | null }[];
}
export interface BrainEvent {
  id: string;
  runId: string;
  type: string;
  stepId: string | null;
  data: Record<string, unknown>;
  at: string;
}
export interface BrainTierMode { available: boolean; route?: { runtime: string; model: string }; waitSeconds?: number; reason?: string }

export interface BrainClientOptions { baseUrl: string; apiKey: string; fetchImpl?: typeof fetch; timeoutMs?: number }

export class BrainClient {
  constructor(private readonly o: BrainClientOptions) {}

  private url(path: string) {
    return this.o.baseUrl.replace(/\/$/, '') + path;
  }

  private async call<T>(method: string, path: string, body?: unknown, headers: Record<string, string> = {}, signal?: AbortSignal): Promise<T> {
    const timeout = AbortSignal.timeout(this.o.timeoutMs ?? 15_000);
    let res: Response;
    try {
      res = await (this.o.fetchImpl ?? fetch)(this.url(path), {
        method,
        headers: { authorization: `Bearer ${this.o.apiKey}`, ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      });
    } catch (err) {
      throw new BrainError(`CENTRAL-BRAIN unreachable: ${(err as Error).message}`, null);
    }
    const text = await res.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      /* non-JSON error body */
    }
    if (!res.ok) throw new BrainError(`CENTRAL-BRAIN ${method} ${path} returned ${res.status}: ${(json as { error?: string } | null)?.error ?? text.slice(0, 200)}`, res.status);
    return json as T;
  }

  /** True only when the platform answers /ready (its database answers). Never throws. */
  async healthCheck(): Promise<{ ok: boolean; detail: string }> {
    try {
      const res = await (this.o.fetchImpl ?? fetch)(this.url('/ready'), { signal: AbortSignal.timeout(5_000) });
      return { ok: res.ok, detail: res.ok ? 'ready' : `ready returned ${res.status}` };
    } catch (err) {
      return { ok: false, detail: `unreachable: ${(err as Error).message}` };
    }
  }

  async getCapabilities() {
    const [modes, runtimes] = await Promise.all([
      this.call<{ tiers: Record<string, Record<string, BrainTierMode>> }>('GET', '/v1/execution-modes'),
      this.call<{ runtimes: { name: string; type: string; licence: string; routes: { tier: string; model: string }[] }[] }>('GET', '/v1/runtimes'),
    ]);
    return { tiers: modes.tiers, runtimes: runtimes.runtimes };
  }

  /** The models this project may be routed to, by tier, as the platform reports them. Nothing is inferred. */
  async discoverModels() {
    const { runtimes } = await this.getCapabilities();
    return runtimes.flatMap((r) => (r.routes ?? []).map((route) => ({ runtime: r.name, licence: r.licence, tier: route.tier, model: route.model })));
  }

  /** Whether a tier has a model route open right now for work someone is waiting for. Null when the platform does not say. */
  async attendedRoute(tier: string, signal?: AbortSignal): Promise<BrainTierMode | null> {
    const { tiers } = await this.call<{ tiers: Record<string, Record<string, BrainTierMode>> }>('GET', '/v1/execution-modes', undefined, {}, signal);
    return tiers?.[tier]?.attended ?? null;
  }

  startRun(req: { workflow: { id: string; version: number }; tenant: string; input: Record<string, unknown>; attended?: boolean }, idempotencyKey: string, signal?: AbortSignal) {
    return this.call<{ id: string }>('POST', '/v1/runs', req, { 'idempotency-key': idempotencyKey }, signal);
  }

  getExecutionStatus(runId: string) {
    return this.call<BrainRunView>('GET', `/v1/runs/${encodeURIComponent(runId)}`);
  }

  cancelRun(runId: string, reason: string) {
    return this.call<unknown>('POST', `/v1/runs/${encodeURIComponent(runId)}/cancel`, { actor: 'jabady-concierge', reason });
  }

  registerAgent(def: { id: string; version: number }) {
    return this.call<unknown>('PUT', `/v1/agents/${def.id}/versions/${def.version}`, def);
  }
  registerWorkflow(def: { id: string; version: number }) {
    return this.call<unknown>('PUT', `/v1/workflows/${def.id}/versions/${def.version}`, def);
  }
  registerTool(def: { name: string }) {
    return this.call<unknown>('PUT', `/v1/tools/${def.name}`, def);
  }

  /**
   * The run's events as they are recorded, until the run ends (the platform closes the stream) or `signal` aborts.
   * Resumes after a dropped connection from the last event id.
   */
  async *streamRunEvents(runId: string, signal: AbortSignal): AsyncGenerator<BrainEvent> {
    let after = '0';
    for (let reconnects = 0; reconnects <= 3 && !signal.aborted; reconnects++) {
      let res: Response;
      try {
        res = await (this.o.fetchImpl ?? fetch)(this.url(`/v1/runs/${encodeURIComponent(runId)}/events?after=${after}`), {
          headers: { authorization: `Bearer ${this.o.apiKey}`, accept: 'text/event-stream' },
          signal,
        });
      } catch (err) {
        if (signal.aborted) return;
        if (reconnects === 3) throw new BrainError(`CENTRAL-BRAIN event stream unreachable: ${(err as Error).message}`, null);
        continue;
      }
      if (!res.ok || !res.body) throw new BrainError(`CENTRAL-BRAIN event stream returned ${res.status}`, res.status);
      let ended = false;
      for await (const ev of parseSse(res.body, signal)) {
        after = ev.id || after;
        try {
          const parsed = JSON.parse(ev.data) as BrainEvent;
          yield parsed;
          if (parsed.type === 'run.succeeded' || parsed.type === 'run.failed' || parsed.type === 'run.cancelled') ended = true;
        } catch {
          /* a malformed frame is skipped, never invented */
        }
      }
      if (ended) return;
      // The platform closes the stream when the run is no longer running: stop if it has ended, else reconnect.
      const view = await this.getExecutionStatus(runId);
      if (view.status !== 'running') return;
    }
  }
}

/** Minimal text/event-stream parser: yields {id, event, data} per frame. */
export async function* parseSse(body: ReadableStream<Uint8Array>, signal?: AbortSignal): AsyncGenerator<{ id: string; event: string; data: string }> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  try {
    while (!signal?.aborted) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let idx: number;
      while ((idx = buf.search(/\r?\n\r?\n/)) !== -1) {
        const frame = buf.slice(0, idx);
        buf = buf.slice(idx + (buf[idx] === '\r' ? 4 : 2));
        let id = '';
        let event = 'message';
        const data: string[] = [];
        for (const line of frame.split(/\r?\n/)) {
          if (line.startsWith(':')) continue;
          const colon = line.indexOf(':');
          const field = colon === -1 ? line : line.slice(0, colon);
          const val = colon === -1 ? '' : line.slice(colon + 1).replace(/^ /, '');
          if (field === 'id') id = val;
          else if (field === 'event') event = val;
          else if (field === 'data') data.push(val);
        }
        if (data.length) yield { id, event, data: data.join('\n') };
      }
    }
  } finally {
    reader.releaseLock();
  }
}

/** The headers CENTRAL-BRAIN signs tool calls with (packages/contracts SIGNATURE_HEADER / TIMESTAMP_HEADER). */
export const BRAIN_SIGNATURE_HEADER = 'x-cb-signature';
export const BRAIN_TIMESTAMP_HEADER = 'x-cb-timestamp';

/**
 * Verifies a CENTRAL-BRAIN tool call: HMAC-SHA256 of `${timestamp}.${rawBody}` with the project's signing secret,
 * within a 5-minute window. Same scheme as @central-brain/client verifySignature, reimplemented so Jabady does not
 * depend on the platform's packages.
 */
export function verifyBrainSignature(args: { secret: string; rawBody: string; signature: string | null; timestamp: string | null; now?: number; maxAgeSeconds?: number }): boolean {
  if (!args.secret || !args.signature || !args.timestamp) return false;
  const age = Math.abs((args.now ?? Date.now()) / 1000 - Number(args.timestamp));
  if (!Number.isFinite(age) || age > (args.maxAgeSeconds ?? 300)) return false;
  const expected = createHmac('sha256', args.secret).update(`${args.timestamp}.${args.rawBody}`).digest();
  const given = Buffer.from(args.signature, 'hex');
  return given.length === expected.length && timingSafeEqual(given, expected);
}
