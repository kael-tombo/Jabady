/**
 * Claude via the official Anthropic SDK.
 *
 * - Streaming manual tool loop: text deltas stream to the visitor; the full
 *   message (thinking blocks included) is appended back unchanged.
 * - Adaptive thinking is always on for Claude Opus 5.5; `effort` controls depth.
 * - Server-side refusal fallback ("default") is enabled unless turned off.
 * - The system prompt is cached (stable prefix: tools → system).
 */
import Anthropic from '@anthropic-ai/sdk';
import { conciergeConfig } from '../config';
import { ProviderUnavailableError, type LlmProvider, type LlmSession, type StepResult, type ToolCall } from './types';

export function anthropicProvider(): LlmProvider {
  const cfg = conciergeConfig().llm;
  const model = cfg.anthropic.model;
  return {
    id: 'anthropic',
    model,
    available: () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN),
    createSession({ system, history, tools, maxTokens }): LlmSession {
      const client = new Anthropic({ timeout: cfg.requestTimeoutMs, maxRetries: 2 });
      const messages: Anthropic.Beta.BetaMessageParam[] = history.map((m) => ({ role: m.role, content: m.content }));
      const toolDefs: Anthropic.Beta.BetaTool[] = tools.map((t) => ({
        name: t.name,
        description: t.description,
        input_schema: t.inputSchema as Anthropic.Beta.BetaTool.InputSchema,
        eager_input_streaming: true,
      }));
      let produced = false;

      return {
        async step(onText, signal, onEffect) {
          const stream = client.beta.messages.stream(
            {
              model,
              max_tokens: maxTokens,
              system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
              tools: toolDefs,
              messages,
              output_config: { effort: cfg.anthropic.effort },
              ...(cfg.anthropic.refusalFallback ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
            },
            { signal },
          );
          stream.on('text', (delta) => {
            produced = true;
            onText(delta);
          });

          // Shown while the model writes the call, which for a long one (a brief) takes seconds.
          stream.on('streamEvent', (e) => {
            if (e.type === 'content_block_start' && e.content_block.type === 'tool_use') onEffect?.({ tool: e.content_block.name, status: 'running' });
          });

          let message: Anthropic.Beta.BetaMessage;
          try {
            message = await stream.finalMessage();
          } catch (err) {
            if (signal?.aborted) throw err;
            // Fail over to another provider only if nothing reached the visitor yet.
            if (!produced && err instanceof Anthropic.APIError) {
              const retryable = !(err instanceof Anthropic.BadRequestError);
              throw new ProviderUnavailableError(`Anthropic ${err.status ?? ''} ${err.message}`.trim(), 'anthropic', retryable);
            }
            if (!produced && !(err instanceof Anthropic.APIError)) {
              throw new ProviderUnavailableError(`Anthropic stream failed: ${err instanceof Error ? err.message : String(err)}`, 'anthropic');
            }
            throw err;
          }

          // Append the whole content back: thinking and tool_use blocks must be returned unchanged.
          messages.push({ role: 'assistant', content: message.content as Anthropic.Beta.BetaContentBlockParam[] });

          const text = message.content.filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === 'text').map((b) => b.text).join('');
          const toolCalls: ToolCall[] = message.content
            .filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === 'tool_use')
            .map((b) => ({ id: b.id, name: b.name, input: b.input }));

          const stop: StepResult['stop'] =
            message.stop_reason === 'refusal' ? 'refusal'
              : message.stop_reason === 'max_tokens' ? 'max_tokens'
                : message.stop_reason === 'tool_use' ? 'tool_use'
                  : message.stop_reason === 'end_turn' ? 'end' : 'other';

          return {
            text,
            toolCalls,
            stop,
            model: message.model,
            usage: {
              inputTokens: (message.usage.input_tokens ?? 0) + (message.usage.cache_read_input_tokens ?? 0) + (message.usage.cache_creation_input_tokens ?? 0),
              outputTokens: message.usage.output_tokens ?? 0,
            },
          };
        },
        addToolResults(results) {
          // All results for one assistant turn go back in a single user message.
          messages.push({
            role: 'user',
            content: results.map((r) => ({ type: 'tool_result' as const, tool_use_id: r.id, content: r.content, is_error: r.isError || undefined })),
          });
        },
      };
    },
  };
}
