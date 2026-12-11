/**
 * Provider-neutral LLM interface. Each provider keeps its own native message
 * list for the duration of one visitor turn (so Claude's thinking blocks are
 * passed back unchanged during the tool loop); the orchestrator only sees
 * text deltas, tool calls and usage.
 */

export interface ToolSpec {
  name: string;
  description: string;
  /** JSON Schema (object) */
  inputSchema: Record<string, unknown>;
}

export interface HistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ToolCall {
  id: string;
  name: string;
  /** Parsed input; may be invalid. The orchestrator validates it before running anything. */
  input: unknown;
  /** Set when the provider could not parse the arguments at all. */
  parseError?: string;
}

export interface StepResult {
  text: string;
  toolCalls: ToolCall[];
  /** end | tool_use | max_tokens | refusal | other */
  stop: 'end' | 'tool_use' | 'max_tokens' | 'refusal' | 'other';
  usage: { inputTokens: number; outputTokens: number };
  /** Model that actually answered (may differ from the requested one after a server-side fallback). */
  model: string;
}

export interface ToolResult {
  id: string;
  content: string;
  isError?: boolean;
}

export interface LlmSession {
  /** Runs one model call. Text deltas are pushed to onText as they stream. */
  step(onText: (delta: string) => void, signal?: AbortSignal): Promise<StepResult>;
  /** Appends the results of the tool calls from the last step. */
  addToolResults(results: ToolResult[]): void;
}

export interface LlmProvider {
  id: 'anthropic' | 'opencode-go' | 'mock';
  model: string;
  available(): boolean;
  createSession(input: { system: string; history: HistoryMessage[]; tools: ToolSpec[]; maxTokens: number }): LlmSession;
}

/** Raised when a provider fails before producing any output, so the router may fall back. */
export class ProviderUnavailableError extends Error {
  constructor(message: string, readonly provider: string, readonly retryable = true) {
    super(message);
    this.name = 'ProviderUnavailableError';
  }
}
