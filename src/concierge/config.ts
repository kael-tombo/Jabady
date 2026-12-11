/**
 * Concierge configuration, read from the environment on every call so tests
 * can stub variables. Nothing here is a secret that reaches the browser:
 * only NEXT_PUBLIC_* values are exposed to the client bundle.
 */

export type LlmProviderId = 'anthropic' | 'opencode-go' | 'mock';
export type EmbeddingProviderId = 'opencode-go' | 'none';
export type BookingProviderId = 'calendly' | 'google' | 'none';

function int(name: string, fallback: number): number {
  const v = Number.parseInt(process.env[name] ?? '', 10);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

function list<T extends string>(name: string, allowed: readonly T[], fallback: T[]): T[] {
  const raw = process.env[name];
  if (!raw) return fallback;
  const items = raw.split(',').map((s) => s.trim()).filter((s): s is T => (allowed as readonly string[]).includes(s));
  return items.length ? items : fallback;
}

const LLM_PROVIDERS = ['anthropic', 'opencode-go', 'mock'] as const;

export function conciergeConfig() {
  const env = process.env;
  const primary = (LLM_PROVIDERS as readonly string[]).includes(env.CONCIERGE_LLM_PROVIDER ?? '')
    ? (env.CONCIERGE_LLM_PROVIDER as LlmProviderId)
    : env.ANTHROPIC_API_KEY
      ? 'anthropic'
      : env.OPENCODE_API_KEY
        ? 'opencode-go'
        : 'mock';

  return {
    /** Master switch. The widget renders only when this is "true". */
    enabled: env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true',
    llm: {
      /** Ordered provider chain: the first is tried first, the rest are fallbacks. */
      chain: [primary, ...list('CONCIERGE_LLM_FALLBACK', LLM_PROVIDERS, []).filter((p) => p !== primary)],
      anthropic: {
        model: env.CONCIERGE_ANTHROPIC_MODEL || 'claude-opus-5-5',
        /** low | medium | high | xhigh | max. Chat answers do well at low. */
        effort: (env.CONCIERGE_ANTHROPIC_EFFORT || 'low') as 'low' | 'medium' | 'high' | 'xhigh' | 'max',
        /** Server-side refusal fallback (beta). Set "off" to disable. */
        refusalFallback: env.CONCIERGE_ANTHROPIC_REFUSAL_FALLBACK !== 'off',
      },
      opencodeGo: {
        /** OpenAI-compatible base for OpenCode Go. Verify against https://opencode.ai/docs/go. */
        baseUrl: (env.OPENCODE_GO_BASE_URL || 'https://opencode.ai/inference/go/openai/v1').replace(/\/$/, ''),
        model: env.OPENCODE_GO_MODEL || 'kimi-k3',
      },
      maxOutputTokens: int('CONCIERGE_MAX_OUTPUT_TOKENS', 4096),
      /** Upper bound on model calls per visitor message (tool loop iterations). */
      maxSteps: int('CONCIERGE_MAX_STEPS', 6),
      maxToolCallsPerTurn: int('CONCIERGE_MAX_TOOL_CALLS', 8),
      requestTimeoutMs: int('CONCIERGE_LLM_TIMEOUT_MS', 60_000),
      /** History window sent to the model, in messages. Older turns are summarized. */
      historyWindow: int('CONCIERGE_HISTORY_WINDOW', 16),
    },
    embeddings: {
      provider: (env.CONCIERGE_EMBEDDINGS_PROVIDER === 'opencode-go' && env.OPENCODE_API_KEY ? 'opencode-go' : 'none') as EmbeddingProviderId,
      baseUrl: (env.OPENCODE_GO_EMBEDDINGS_BASE_URL || 'https://opencode.ai/inference/go/openai/v1').replace(/\/$/, ''),
      /** Multilingual model: French queries retrieve English sources natively. */
      model: env.CONCIERGE_EMBEDDINGS_MODEL || 'qwen3-embedding-8b',
    },
    retrieval: {
      topK: int('CONCIERGE_RETRIEVAL_TOP_K', 6),
      /** Minimum fused relevance below which a passage is not used as evidence. */
      minScore: Number(env.CONCIERGE_RETRIEVAL_MIN_SCORE ?? '0.15'),
    },
    booking: {
      provider: (['calendly', 'google'].includes(env.CONCIERGE_BOOKING_PROVIDER ?? '')
        ? env.CONCIERGE_BOOKING_PROVIDER
        : env.GOOGLE_CALENDAR_ID && env.GOOGLE_SERVICE_ACCOUNT_JSON
          ? 'google'
          : env.NEXT_PUBLIC_CALENDLY_URL
            ? 'calendly'
            : 'none') as BookingProviderId,
      calendlyUrl: env.NEXT_PUBLIC_CALENDLY_URL || '',
      google: {
        calendarId: env.GOOGLE_CALENDAR_ID || '',
        serviceAccountJson: env.GOOGLE_SERVICE_ACCOUNT_JSON || '',
        timeZone: env.CONCIERGE_BOOKING_TIMEZONE || 'UTC',
        slotMinutes: int('CONCIERGE_BOOKING_SLOT_MINUTES', 30),
        /** Working hours in the booking time zone, e.g. "09:00-17:00". */
        hours: env.CONCIERGE_BOOKING_HOURS || '09:00-17:00',
        /** ISO weekdays offered, 1 = Monday. */
        days: (env.CONCIERGE_BOOKING_DAYS || '1,2,3,4,5').split(',').map(Number).filter((d) => d >= 1 && d <= 7),
        horizonDays: int('CONCIERGE_BOOKING_HORIZON_DAYS', 14),
      },
    },
    security: {
      /** Origins allowed to call the API (the site itself is always allowed). */
      allowedOrigins: (env.CONCIERGE_ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),
      approvalTtlMinutes: int('CONCIERGE_APPROVAL_TTL_MINUTES', 15),
      retentionDays: int('CONCIERGE_RETENTION_DAYS', 90),
      maxMessageChars: int('CONCIERGE_MAX_MESSAGE_CHARS', 4000),
      chatRatePerMinute: int('CONCIERGE_CHAT_RATE_PER_MINUTE', 10),
      chatRatePerDay: int('CONCIERGE_CHAT_RATE_PER_DAY', 200),
      conversationRatePerHour: int('CONCIERGE_CONVERSATION_RATE_PER_HOUR', 20),
      maxMessagesPerConversation: int('CONCIERGE_MAX_MESSAGES_PER_CONVERSATION', 120),
    },
    admin: {
      sessionSecret: env.CONCIERGE_ADMIN_SESSION_SECRET || '',
      /** JSON: [{"email":"…","role":"admin"|"viewer","passwordHash":"scrypt$…"}] */
      users: env.CONCIERGE_ADMIN_USERS || '',
    },
  };
}

export type ConciergeConfig = ReturnType<typeof conciergeConfig>;

/** USD per million tokens, for cost monitoring. Unknown models cost 0 and are flagged in analytics. */
export const MODEL_PRICES: Record<string, { input: number; output: number }> = {
  'claude-opus-5-5': { input: 4, output: 20 },
  'claude-sonnet-5-5': { input: 2, output: 10 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5 },
};

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const p = MODEL_PRICES[model];
  if (!p) return 0;
  return (inputTokens * p.input + outputTokens * p.output) / 1_000_000;
}
