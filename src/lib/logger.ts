/**
 * Lightweight structured logging — no external dependency.
 * Outputs JSON in production, colored console in development.
 * Includes request context (path, method, timestamp) when available.
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  [key: string]: unknown;
}

const isDev = process.env.NODE_ENV !== 'production';

const colors: Record<LogLevel, string> = {
  debug: '\x1b[36m', // cyan
  info: '\x1b[32m',  // green
  warn: '\x1b[33m',  // yellow
  error: '\x1b[31m', // red
};

const reset = '\x1b[0m';

function log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...meta,
  };

  if (isDev) {
    // Colored console in dev
    const color = colors[level];
    const metaStr = meta ? ' ' + JSON.stringify(meta) : '';
    console[level === 'debug' ? 'log' : level](`${color}[${level.toUpperCase()}]${reset} ${message}${metaStr}`);
  } else {
    // JSON in production (for log aggregation)
    console[level === 'debug' ? 'log' : level](JSON.stringify(entry));
  }
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => log('debug', message, meta),
  info: (message: string, meta?: Record<string, unknown>) => log('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>) => log('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>) => log('error', message, meta),
};

/** Create a request-scoped logger that includes request context */
export function createRequestLogger(req: { method?: string; url?: string; headers?: Headers }) {
  const requestId = req.headers?.get('x-request-id') || crypto.randomUUID().slice(0, 8);
  const path = req.url ? new URL(req.url).pathname : '/';

  return {
    debug: (message: string, meta?: Record<string, unknown>) =>
      log('debug', message, { requestId, method: req.method, path, ...meta }),
    info: (message: string, meta?: Record<string, unknown>) =>
      log('info', message, { requestId, method: req.method, path, ...meta }),
    warn: (message: string, meta?: Record<string, unknown>) =>
      log('warn', message, { requestId, method: req.method, path, ...meta }),
    error: (message: string, meta?: Record<string, unknown>) =>
      log('error', message, { requestId, method: req.method, path, ...meta }),
  };
}
