/**
 * Deterministic offline provider for tests and keyless local development.
 * It is labelled "mock" everywhere (health endpoint, admin, run records) and
 * is never selected in production unless explicitly configured.
 *
 * Behaviour: on the first step it calls search_knowledge with the visitor's
 * message; on the next step it answers from the tool result, citing the
 * first passage. Scripted steps can be injected for tests.
 */
import type { LlmProvider, LlmSession, StepResult, ToolCall } from './types';

export type MockScript = (ctx: { stepIndex: number; lastUser: string; toolResults: string[] }) => Omit<StepResult, 'usage' | 'model'>;

const defaultScript: MockScript = ({ stepIndex, lastUser, toolResults }) => {
  if (stepIndex === 0) {
    return { text: '', toolCalls: [{ id: 'mock_1', name: 'search_knowledge', input: { query: lastUser } }], stop: 'tool_use' };
  }
  let first: { title?: string; url?: string; text?: string } | undefined;
  try {
    first = (JSON.parse(toolResults[0] ?? '{}') as { passages?: { title: string; url: string; text: string }[] }).passages?.[0];
  } catch {
    first = undefined;
  }
  const text = first
    ? `[mock provider] Based on "${first.title}" (${first.url}): ${first.text?.split('\n').slice(1).join(' ').slice(0, 280)} [1]`
    : "[mock provider] I don't have verified information about that. Would you like me to connect you with the team?";
  return { text, toolCalls: [], stop: 'end' };
};

export function mockProvider(script: MockScript = defaultScript): LlmProvider {
  return {
    id: 'mock',
    model: 'mock-1',
    available: () => true,
    createSession({ history }): LlmSession {
      const rawUser = [...history].reverse().find((m) => m.role === 'user')?.content ?? '';
      const lastUser = rawUser.match(/<visitor_message>\n?([\s\S]*?)\n?<\/visitor_message>/)?.[1] ?? rawUser;
      let stepIndex = 0;
      let toolResults: string[] = [];
      return {
        async step(onText) {
          const out = script({ stepIndex, lastUser, toolResults });
          stepIndex += 1;
          toolResults = [];
          // Stream in small pieces so the SSE path is exercised.
          for (const piece of out.text.match(/.{1,24}/gs) ?? []) onText(piece);
          return { ...out, toolCalls: out.toolCalls as ToolCall[], usage: { inputTokens: 0, outputTokens: 0 }, model: 'mock-1' };
        },
        addToolResults(results) {
          toolResults = results.map((r) => r.content);
        },
      };
    },
  };
}
