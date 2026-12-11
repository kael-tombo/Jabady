/**
 * OpenCode Go (the "agent platform" LLM layer) through its OpenAI-compatible
 * chat-completions endpoint, streamed over SSE with function calling.
 *
 *   OPENCODE_API_KEY       personal or service-account key from the OpenCode console
 *   OPENCODE_GO_BASE_URL   default https://opencode.ai/inference/go/openai/v1
 *   OPENCODE_GO_MODEL      default kimi-k3 (any chat model listed at /v1/models)
 */
import { conciergeConfig } from '../config';
import { ProviderUnavailableError, type LlmProvider, type LlmSession, type StepResult, type ToolCall } from './types';

type OaMessage =
  | { role: 'system' | 'user'; content: string }
  | { role: 'assistant'; content: string | null; tool_calls?: { id: string; type: 'function'; function: { name: string; arguments: string } }[] }
  | { role: 'tool'; tool_call_id: string; content: string };

interface Delta {
  content?: string | null;
  tool_calls?: { index: number; id?: string; function?: { name?: string; arguments?: string } }[];
}

/** Parses an SSE byte stream into JSON payloads of `data:` lines. */
export async function* sseJson(body: ReadableStream<Uint8Array>): AsyncGenerator<unknown> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith('data:')) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') return;
      try {
        yield JSON.parse(data);
      } catch {
        // ignore keep-alives and malformed lines
      }
    }
  }
}

export function opencodeGoProvider(fetchImpl: typeof fetch = fetch): LlmProvider {
  const cfg = conciergeConfig().llm;
  const { baseUrl, model } = cfg.opencodeGo;
  return {
    id: 'opencode-go',
    model,
    available: () => Boolean(process.env.OPENCODE_API_KEY),
    createSession({ system, history, tools, maxTokens }): LlmSession {
      const messages: OaMessage[] = [{ role: 'system', content: system }, ...history.map((m) => ({ role: m.role, content: m.content }) as OaMessage)];
      const toolDefs = tools.map((t) => ({ type: 'function' as const, function: { name: t.name, description: t.description, parameters: t.inputSchema } }));
      let produced = false;

      return {
        async step(onText, signal) {
          let res: Response;
          try {
            res = await fetchImpl(`${baseUrl}/chat/completions`, {
              method: 'POST',
              headers: { Authorization: `Bearer ${process.env.OPENCODE_API_KEY}`, 'Content-Type': 'application/json' },
              body: JSON.stringify({ model, messages, tools: toolDefs, tool_choice: 'auto', max_tokens: maxTokens, stream: true, stream_options: { include_usage: true } }),
              signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(cfg.requestTimeoutMs)]) : AbortSignal.timeout(cfg.requestTimeoutMs),
            });
          } catch (err) {
            if (signal?.aborted) throw err;
            throw new ProviderUnavailableError(`OpenCode Go request failed: ${err instanceof Error ? err.message : String(err)}`, 'opencode-go');
          }
          if (!res.ok || !res.body) {
            if (!produced) throw new ProviderUnavailableError(`OpenCode Go returned ${res.status}`, 'opencode-go', res.status !== 400);
            throw new Error(`OpenCode Go returned ${res.status}`);
          }

          let text = '';
          let finish: string | null = null;
          let usage = { inputTokens: 0, outputTokens: 0 };
          let answeredBy = model;
          const calls = new Map<number, { id: string; name: string; args: string }>();

          for await (const chunk of sseJson(res.body)) {
            const c = chunk as { model?: string; choices?: { delta?: Delta; finish_reason?: string | null }[]; usage?: { prompt_tokens?: number; completion_tokens?: number } };
            if (c.model) answeredBy = c.model;
            if (c.usage) usage = { inputTokens: c.usage.prompt_tokens ?? 0, outputTokens: c.usage.completion_tokens ?? 0 };
            const choice = c.choices?.[0];
            if (!choice) continue;
            if (choice.delta?.content) {
              produced = true;
              text += choice.delta.content;
              onText(choice.delta.content);
            }
            for (const tc of choice.delta?.tool_calls ?? []) {
              const cur = calls.get(tc.index) ?? { id: '', name: '', args: '' };
              if (tc.id) cur.id = tc.id;
              if (tc.function?.name) cur.name += tc.function.name;
              if (tc.function?.arguments) cur.args += tc.function.arguments;
              calls.set(tc.index, cur);
            }
            if (choice.finish_reason) finish = choice.finish_reason;
          }

          const ordered = [...calls.entries()].sort((a, b) => a[0] - b[0]).map(([i, c]) => ({ ...c, id: c.id || `call_${i}` }));
          messages.push({
            role: 'assistant',
            content: text || null,
            ...(ordered.length ? { tool_calls: ordered.map((c) => ({ id: c.id, type: 'function' as const, function: { name: c.name, arguments: c.args } })) } : {}),
          });

          const toolCalls: ToolCall[] = ordered.map((c) => {
            try {
              return { id: c.id, name: c.name, input: c.args ? JSON.parse(c.args) : {} };
            } catch {
              return { id: c.id, name: c.name, input: null, parseError: 'Arguments were not valid JSON' };
            }
          });

          const stop: StepResult['stop'] =
            finish === 'tool_calls' || toolCalls.length ? 'tool_use'
              : finish === 'length' ? 'max_tokens'
                : finish === 'content_filter' ? 'refusal'
                  : finish === 'stop' ? 'end' : 'other';

          return { text, toolCalls, stop, usage, model: answeredBy };
        },
        addToolResults(results) {
          for (const r of results) messages.push({ role: 'tool', tool_call_id: r.id, content: r.isError ? `ERROR: ${r.content}` : r.content });
        },
      };
    },
  };
}
