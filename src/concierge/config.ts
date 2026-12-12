/**
 * Concierge configuration, read from the environment on every call so tests
 * can stub variables. Nothing here is a secret that reaches the browser:
 * only NEXT_PUBLIC_* values are exposed to the client bundle.
 */

/**
 * Real providers only (ADR-0001, ADR-0002). There is no mock and no silent substitute:
 * the brain named by CONCIERGE_BRAIN is the only one used, and when it is not
 * configured the concierge reports itself unavailable instead of answering.
 *  - anthropic: Jabady calls the Anthropic API directly (ADR-0001).
 *  - central-brain: every turn runs as a CENTRAL-BRAIN run on a commercial route (ADR-0002).
 *  - claude-code: the owner's own testing on this machine, through the signed-in Claude Code CLI (ADR-0002 amendment 2).
 */
export type LlmProviderId = 'anthropic' | 'central-brain' | 'claude-code';
/** `openai-compatible`: any commercial POST /embeddings endpoint (OpenAI, Voyage AI, …). */
export type EmbeddingProviderId = 'openai-compatible' | 'none';
export type BookingProviderId = 'calendly' | 'google' | 'none';

function int(name: string, fallback: number): number {
  const v = Number.parseInt(process.env[name] ?? '', 10);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

/**
 * Hosts whose terms limit use to the account holder's own internal use (OpenCode
 * Go/Zen; CENTRAL-BRAIN ADR-001). A public concierge serves third parties, so it
 * refuses them in code rather than relying on configuration discipline.
 */
export function isInternalOnlyHost(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === 'opencode.ai' || host.endsWith('.opencode.ai');
  } catch {
    return false;
  }
}

/**
 * CENTRAL-BRAIN connection (ADR-0002). All four values are required together; `problem` says what is missing.
 * callbackBaseUrl is Jabady's own public origin as CENTRAL-BRAIN can reach it: never guessed, because the right value
 * depends on where each side runs (container network, host, or the public deployment).
 */
/** Hosts that mean "this machine". host.docker.internal is how a container names it, so it is not one of them. */
export function isLoopbackHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]' || hostname === '::1';
}

function urlHost(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function centralBrainConfig(env: NodeJS.ProcessEnv) {
  const baseUrl = (env.CENTRAL_BRAIN_URL || '').replace(/\/$/, '');
  const apiKey = env.CENTRAL_BRAIN_API_KEY || '';
  const signingSecret = env.CENTRAL_BRAIN_SIGNING_SECRET || '';
  const callbackBaseUrl = (env.CENTRAL_BRAIN_CALLBACK_BASE_URL || '').replace(/\/$/, '');
  const missing = [
    !baseUrl && 'CENTRAL_BRAIN_URL',
    !apiKey && 'CENTRAL_BRAIN_API_KEY',
    !signingSecret && 'CENTRAL_BRAIN_SIGNING_SECRET',
    !callbackBaseUrl && 'CENTRAL_BRAIN_CALLBACK_BASE_URL',
  ].filter(Boolean);
  // The owner's own attended testing on OpenCode Go, whose terms allow internal use only (ADR-0002 amendment). Never
  // on a deployment, never in a production build, never against a remote platform.
  const internalDev = env.CENTRAL_BRAIN_INTERNAL_DEV === 'true';
  const misplaced = internalDev && (isDeployed(env) || (baseUrl !== '' && !isLoopbackHost(urlHost(baseUrl))));
  return {
    baseUrl, apiKey, signingSecret, callbackBaseUrl, internalDev,
    problem: misplaced
      ? 'refused: CENTRAL_BRAIN_INTERNAL_DEV is for internal testing on this machine only (next dev, local CENTRAL-BRAIN)'
      : missing.length ? `not configured: set ${missing.join(', ')}` : null,
  };
}

/** A deployment, as opposed to `next dev` on someone's machine. */
function isDeployed(env: NodeJS.ProcessEnv): boolean {
  return env.NODE_ENV === 'production' || Boolean(env.VERCEL);
}

export function conciergeConfig() {
  const env = process.env;
  const provider: LlmProviderId = env.CONCIERGE_BRAIN === 'central-brain' || env.CONCIERGE_BRAIN === 'claude-code' ? env.CONCIERGE_BRAIN : 'anthropic';
  const centralBrain = centralBrainConfig(env);

  return {
    /** Master switch. The widget renders only when this is "true". */
    enabled: env.NEXT_PUBLIC_CONCIERGE_ENABLED === 'true',
    llm: {
      provider,
      anthropic: {
        model: env.CONCIERGE_ANTHROPIC_MODEL || 'claude-opus-5-5',
        /** low | medium | high | xhigh | max. Chat answers do well at low. */
        effort: (env.CONCIERGE_ANTHROPIC_EFFORT || 'low') as 'low' | 'medium' | 'high' | 'xhigh' | 'max',
        /** Server-side refusal fallback (beta). Set "off" to disable. */
        refusalFallback: env.CONCIERGE_ANTHROPIC_REFUSAL_FALLBACK !== 'off',
      },
      maxOutputTokens: int('CONCIERGE_MAX_OUTPUT_TOKENS', 4096),
      /** Upper bound on model calls per visitor message (tool loop iterations). */
      maxSteps: int('CONCIERGE_MAX_STEPS', 6),
      maxToolCallsPerTurn: int('CONCIERGE_MAX_TOOL_CALLS', 8),
      requestTimeoutMs: int('CONCIERGE_LLM_TIMEOUT_MS', 60_000),
      /** Messages sent to the model with each turn. Older ones are dropped, so it must cover a whole discovery conversation. */
      historyWindow: int('CONCIERGE_HISTORY_WINDOW', 40),
    },
    /** The selected brain is for the owner's testing only: localhost requests, real failure reasons shown. */
    internalDev: provider === 'claude-code' || (provider === 'central-brain' && centralBrain.internalDev),
    centralBrain,
    claudeCode: {
      bin: env.CONCIERGE_CLAUDE_CODE_BIN || 'claude',
      /** The same model as the Anthropic route by default, so testing here says something about launch. */
      model: env.CONCIERGE_CLAUDE_CODE_MODEL || env.CONCIERGE_ANTHROPIC_MODEL || 'claude-opus-5-5',
      // A personal sign-in answers its owner, never visitors.
      problem: isDeployed(env) ? 'refused: CONCIERGE_BRAIN=claude-code is for internal testing on this machine only (next dev)' : null,
    },
    embeddings: embeddingsConfig(env),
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

/**
 * Embeddings are configured only when provider, base URL, key and model are all
 * set and the host is not internal-only. There is no default model: it must be
 * one the configured provider actually serves, and multilingual support must be
 * verified against that provider (see the evaluation document), not assumed.
 */
function embeddingsConfig(env: NodeJS.ProcessEnv) {
  const baseUrl = (env.CONCIERGE_EMBEDDINGS_BASE_URL || '').replace(/\/$/, '');
  const model = env.CONCIERGE_EMBEDDINGS_MODEL || '';
  const apiKey = env.CONCIERGE_EMBEDDINGS_API_KEY || '';
  let problem: string | null = null;
  if (env.CONCIERGE_EMBEDDINGS_PROVIDER !== 'openai-compatible') problem = 'CONCIERGE_EMBEDDINGS_PROVIDER is not set to "openai-compatible"';
  else if (!baseUrl || !model || !apiKey) problem = 'CONCIERGE_EMBEDDINGS_BASE_URL, CONCIERGE_EMBEDDINGS_MODEL and CONCIERGE_EMBEDDINGS_API_KEY must all be set';
  else if (isInternalOnlyHost(baseUrl)) problem = `${new URL(baseUrl).hostname} is limited to internal use and cannot serve a public concierge`;
  return {
    provider: (problem ? 'none' : 'openai-compatible') as EmbeddingProviderId,
    /** Why embeddings are off, for the health endpoint and ingestion reports. */
    problem,
    baseUrl,
    model,
    apiKey,
    /** Some models (E5) are trained with a label in front of each text, and rank badly without it. */
    queryPrefix: env.CONCIERGE_EMBEDDINGS_QUERY_PREFIX ?? '',
    passagePrefix: env.CONCIERGE_EMBEDDINGS_PASSAGE_PREFIX ?? '',
    /**
     * How far above the question's average similarity to all passages a match must be. Relative, because some models (E5)
     * score even unrelated texts above 0.7, so no fixed similarity separates a match from noise. 0 keeps every match.
     */
    minAboveAverage: Number(env.CONCIERGE_EMBEDDINGS_MIN_ABOVE_AVERAGE || '0'),
  };
}

/** USD per million tokens, for cost monitoring. A model not listed here has an unknown cost (null), never zero. */
export const MODEL_PRICES: Record<string, { input: number; output: number }> = {
  'claude-opus-5-5': { input: 4, output: 20 },
  'claude-sonnet-5-5': { input: 2, output: 10 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5 },
};

export function costUsd(model: string, inputTokens: number, outputTokens: number): number | null {
  const p = MODEL_PRICES[model];
  if (!p) return null;
  return (inputTokens * p.input + outputTokens * p.output) / 1_000_000;
}
