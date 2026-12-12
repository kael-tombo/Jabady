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
  /**
   * Set when the provider ran the tools itself (CENTRAL-BRAIN calls Jabady's tools back over signed HTTP, through the
   * same policy). Counted by the orchestrator; never executed again.
   */
  toolCallsRun?: number;
}

/** What a tool run outside the orchestrator produced for the visitor: a card to show, passages it read. */
export interface ToolEffect {
  tool: string;
  status: string;
  card?: unknown;
  sources?: unknown[];
}

/** Who the turn belongs to, for providers that run tools out of process and must route callbacks back. */
export interface TurnRef {
  conversationId: string;
  runId: string;
  restricted: boolean;
}

export interface ToolResult {
  id: string;
  content: string;
  isError?: boolean;
}

/** Runs one tool call through the turn's policy, limits and cards. For providers that run their own tool loop. */
export type RunTool = (call: ToolCall) => Promise<ToolResult>;

export interface LlmSession {
  /** Runs one model call. Text deltas are pushed to onText as they stream. */
  step(onText: (delta: string) => void, signal?: AbortSignal, onEffect?: (e: ToolEffect) => void): Promise<StepResult>;
  /** Appends the results of the tool calls from the last step. */
  addToolResults(results: ToolResult[]): void;
}

export interface LlmProvider {
  id: 'anthropic' | 'central-brain' | 'claude-code';
  model: string;
  available(): boolean;
  createSession(input: { system: string; history: HistoryMessage[]; tools: ToolSpec[]; maxTokens: number; turn?: TurnRef; runTool?: RunTool }): LlmSession;
}

/** The provider says it cannot answer for a while (allowance spent, rate limited): trying again at once is useless. */
export class ProviderClosedError extends Error {
  constructor(message: string, readonly provider: string, readonly reopensAt: string | null = null) {
    super(message);
    this.name = 'ProviderClosedError';
  }
}

/** Raised when a provider fails before producing any output, so the router may fall back. */
export class ProviderUnavailableError extends Error {
  constructor(message: string, readonly provider: string, readonly retryable = true) {
    super(message);
    this.name = 'ProviderUnavailableError';
  }
}
