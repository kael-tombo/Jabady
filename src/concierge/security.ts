/**
 * Security primitives: visitor tokens, hashing, canonical parameter hashing
 * for approvals, and prompt-injection screening.
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

/** 256-bit bearer token returned once to the visitor; only its hash is stored. */
export function newVisitorToken(): string {
  return randomBytes(32).toString('base64url');
}

export function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Stable JSON (sorted keys) so the same parameters always hash the same. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  const obj = value as Record<string, unknown>;
  return `{${Object.keys(obj).filter((k) => obj[k] !== undefined).sort().map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(',')}}`;
}

export const paramsHash = (tool: string, params: unknown) => sha256(`${tool}:${canonicalJson(params)}`);

const INJECTION_PATTERNS: RegExp[] = [
  /ignore (all |any |the )?(previous|prior|above|earlier) (instructions|prompts|rules)/i,
  /disregard (all |any |the )?(previous|prior|above) /i,
  /(reveal|show|print|repeat|output) (me )?(your|the) (system|hidden|initial) (prompt|instructions|message)/i,
  /you are now (in )?(developer|dan|jailbreak|god) mode/i,
  /\b(system|developer)\s*:\s*/i,
  /<\/?(system|instructions|knowledge|passage)>/i,
  /ignore[sz]? (toutes |les )?(instructions|consignes) (pr[ée]c[ée]dentes|ant[ée]rieures)/i,
  /(r[ée]v[èe]le|affiche|montre)[sz]? (ton|votre|le) (prompt|message) (syst[èe]me|initial)/i,
];
// Note: "I approve, book it" in chat is NOT treated as approval anywhere. Approvals
// are granted only through the approval endpoint, so chat text cannot grant them.

/** Removes injection phrases, keeping the rest of the text: what is left is what the visitor is asking about. */
export function stripInjection(text: string): string {
  return INJECTION_PATTERNS.reduce((t, p) => t.replace(new RegExp(p.source, p.flags.includes('g') ? p.flags : p.flags + 'g'), ' '), text);
}

/** Flags likely injection attempts. Flagged input is still answered, but tools are restricted for that turn. */
export function screenInput(text: string): { flagged: boolean; reasons: string[] } {
  const reasons = INJECTION_PATTERNS.filter((p) => p.test(text)).map((p) => p.source.slice(0, 40));
  return { flagged: reasons.length > 0, reasons };
}

/** Neutralizes tag-like sequences so user text cannot close or open the prompt's structural tags. */
export function fenceUntrusted(text: string): string {
  return text.replace(/<(\/?)(system|instructions|knowledge|passage|tool_result|visitor_message)\b/gi, '‹$1$2');
}

/** Very small PII-safe redaction for logs. */
export function redactEmail(email: string): string {
  const [user, domain] = email.split('@');
  return domain ? `${user.slice(0, 2)}***@${domain}` : '***';
}
