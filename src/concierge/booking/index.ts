/**
 * Booking adapters. Two real integrations, selected by CONCIERGE_BOOKING_PROVIDER:
 *
 *  calendly — link handoff. Availability comes from the Calendly API when
 *             CALENDLY_API_TOKEN + CALENDLY_EVENT_TYPE_URI are set; the booking
 *             itself happens on Calendly via a pre-filled link, so the concierge
 *             reports "link ready", never "booked".
 *  google   — Google Calendar API with a service account: free/busy lookup,
 *             event creation (re-checked for conflicts at booking time),
 *             cancellation. Idempotent via a deterministic event id.
 */
import { createSign } from 'node:crypto';
import { conciergeConfig } from '../config';
import { sha256 } from '../security';
import { candidateSlots, type Slot } from './time';

export type Availability =
  | { mode: 'slots'; provider: 'google' | 'calendly'; timeZone: string; slots: Slot[]; schedulingUrl?: string }
  | { mode: 'link'; provider: 'calendly'; url: string }
  | { mode: 'unavailable'; reason: string };

export type BookingOutcome =
  | { status: 'confirmed'; provider: 'google'; externalId: string; start: string; end: string; link?: string; attendeeInvited: boolean }
  | { status: 'handoff_link'; provider: 'calendly'; link: string };

export interface BookingRequest {
  name: string;
  email: string;
  topic: string;
  start?: string;
  idempotencyKey: string;
}

export interface BookingAdapter {
  id: 'google' | 'calendly';
  availability(): Promise<Availability>;
  book(req: BookingRequest): Promise<BookingOutcome>;
  cancel(externalId: string): Promise<void>;
}

export class BookingError extends Error {
  constructor(message: string, readonly code: 'slot_taken' | 'invalid_slot' | 'provider_error' | 'not_supported') {
    super(message);
  }
}

// ----------------------------------------------------------------- Calendly
export function calendlyAdapter(fetchImpl: typeof fetch = fetch): BookingAdapter {
  const cfg = conciergeConfig().booking;
  const base = cfg.calendlyUrl;
  return {
    id: 'calendly',
    async availability() {
      if (!base) return { mode: 'unavailable', reason: 'Calendly URL not configured' };
      const token = process.env.CALENDLY_API_TOKEN;
      const eventType = process.env.CALENDLY_EVENT_TYPE_URI;
      if (!token || !eventType) return { mode: 'link', provider: 'calendly', url: base };
      // Calendly limits the window to 7 days per request.
      const start = new Date(Date.now() + 15 * 60_000);
      const end = new Date(start.getTime() + 7 * 86_400_000 - 60_000);
      const url = `https://api.calendly.com/event_type_available_times?event_type=${encodeURIComponent(eventType)}&start_time=${start.toISOString()}&end_time=${end.toISOString()}`;
      const res = await fetchImpl(url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10_000) });
      if (!res.ok) return { mode: 'link', provider: 'calendly', url: base };
      const json = (await res.json()) as { collection?: { status: string; start_time: string; scheduling_url?: string }[] };
      const slots = (json.collection ?? []).filter((s) => s.status === 'available').slice(0, 12)
        .map((s) => ({ start: s.start_time, end: s.start_time }));
      return { mode: 'slots', provider: 'calendly', timeZone: 'UTC', slots, schedulingUrl: base };
    },
    async book(req) {
      if (!base) throw new BookingError('Calendly URL not configured', 'provider_error');
      const url = new URL(base);
      url.searchParams.set('name', req.name);
      url.searchParams.set('email', req.email);
      url.searchParams.set('a1', req.topic.slice(0, 250));
      if (req.start) url.searchParams.set('month', req.start.slice(0, 7));
      return { status: 'handoff_link', provider: 'calendly', link: url.toString() };
    },
    async cancel() {
      throw new BookingError('Calendly bookings are cancelled from the link in the Calendly confirmation email.', 'not_supported');
    },
  };
}

// ----------------------------------------------------------------- Google Calendar
interface ServiceAccount { client_email: string; private_key: string; token_uri?: string }

let tokenCache: { token: string; exp: number } | null = null;

async function googleAccessToken(sa: ServiceAccount, fetchImpl: typeof fetch): Promise<string> {
  if (tokenCache && tokenCache.exp > Date.now() + 60_000) return tokenCache.token;
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const claims: Record<string, unknown> = {
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/calendar',
    aud: sa.token_uri || 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };
  // Domain-wide delegation lets the service account invite attendees.
  if (process.env.GOOGLE_IMPERSONATE_SUBJECT) claims.sub = process.env.GOOGLE_IMPERSONATE_SUBJECT;
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64(claims)}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url');
  const res = await fetchImpl(sa.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new BookingError(`Google token exchange failed (${res.status})`, 'provider_error');
  const json = (await res.json()) as { access_token: string; expires_in: number };
  tokenCache = { token: json.access_token, exp: Date.now() + json.expires_in * 1000 };
  return json.access_token;
}

/** Google event ids: base32hex characters (a-v, 0-9), 5–1024 long. */
export function googleEventId(idempotencyKey: string): string {
  return `jab${sha256(idempotencyKey).slice(0, 40).replace(/[w-z]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 22))}`;
}

export function googleAdapter(fetchImpl: typeof fetch = fetch): BookingAdapter {
  const cfg = conciergeConfig().booking.google;
  const api = 'https://www.googleapis.com/calendar/v3';
  const sa = (): ServiceAccount => {
    try {
      const raw = cfg.serviceAccountJson.trim().startsWith('{') ? cfg.serviceAccountJson : Buffer.from(cfg.serviceAccountJson, 'base64').toString('utf8');
      return JSON.parse(raw) as ServiceAccount;
    } catch {
      throw new BookingError('GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON or base64 JSON', 'provider_error');
    }
  };
  const call = async (path: string, init: RequestInit = {}) => {
    const token = await googleAccessToken(sa(), fetchImpl);
    return fetchImpl(`${api}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) },
      signal: AbortSignal.timeout(15_000),
    });
  };
  const busy = async (from: number, to: number) => {
    const res = await call('/freeBusy', {
      method: 'POST',
      body: JSON.stringify({ timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString(), timeZone: cfg.timeZone, items: [{ id: cfg.calendarId }] }),
    });
    if (!res.ok) throw new BookingError(`Google free/busy failed (${res.status})`, 'provider_error');
    const json = (await res.json()) as { calendars?: Record<string, { busy?: { start: string; end: string }[]; errors?: unknown[] }> };
    const cal = json.calendars?.[cfg.calendarId];
    if (!cal || cal.errors?.length) throw new BookingError('Google calendar not accessible to the service account', 'provider_error');
    return (cal.busy ?? []).map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) }));
  };
  const slotsNow = async () => {
    const now = Date.now();
    const intervals = await busy(now, now + (cfg.horizonDays + 1) * 86_400_000);
    return candidateSlots({ now, tz: cfg.timeZone, hours: cfg.hours, days: cfg.days, slotMinutes: cfg.slotMinutes, horizonDays: cfg.horizonDays, busy: intervals });
  };

  return {
    id: 'google',
    async availability() {
      if (!cfg.calendarId || !cfg.serviceAccountJson) return { mode: 'unavailable', reason: 'Google Calendar not configured' };
      return { mode: 'slots', provider: 'google', timeZone: cfg.timeZone, slots: await slotsNow() };
    },
    async book(req) {
      if (!req.start) throw new BookingError('A start time is required', 'invalid_slot');
      const start = Date.parse(req.start);
      if (!Number.isFinite(start)) throw new BookingError('Invalid start time', 'invalid_slot');
      const end = start + cfg.slotMinutes * 60_000;
      // Re-check against the live calendar: the slot must still be offered.
      const offered = await slotsNow();
      if (!offered.some((s) => Date.parse(s.start) === start)) throw new BookingError('That time is no longer available', 'slot_taken');

      const invite = Boolean(process.env.GOOGLE_IMPERSONATE_SUBJECT);
      const eventId = googleEventId(req.idempotencyKey);
      const res = await call(`/calendars/${encodeURIComponent(cfg.calendarId)}/events?sendUpdates=${invite ? 'all' : 'none'}`, {
        method: 'POST',
        body: JSON.stringify({
          id: eventId,
          summary: `JABADY consultation — ${req.name}`,
          description: `Booked by Jabady AI on the visitor's explicit approval.\n\nVisitor: ${req.name} <${req.email}>\nTopic: ${req.topic}`,
          start: { dateTime: new Date(start).toISOString(), timeZone: cfg.timeZone },
          end: { dateTime: new Date(end).toISOString(), timeZone: cfg.timeZone },
          ...(invite ? { attendees: [{ email: req.email, displayName: req.name }] } : {}),
        }),
      });
      if (res.status === 409) {
        // Same idempotency key retried: the event already exists.
        const existing = await call(`/calendars/${encodeURIComponent(cfg.calendarId)}/events/${eventId}`);
        if (existing.ok) {
          const ev = (await existing.json()) as { id: string; htmlLink?: string; start: { dateTime: string }; end: { dateTime: string } };
          return { status: 'confirmed', provider: 'google', externalId: ev.id, start: ev.start.dateTime, end: ev.end.dateTime, link: ev.htmlLink, attendeeInvited: invite };
        }
      }
      if (!res.ok) throw new BookingError(`Google event creation failed (${res.status})`, 'provider_error');
      const ev = (await res.json()) as { id: string; htmlLink?: string };
      return { status: 'confirmed', provider: 'google', externalId: ev.id, start: new Date(start).toISOString(), end: new Date(end).toISOString(), link: ev.htmlLink, attendeeInvited: invite };
    },
    async cancel(externalId) {
      const res = await call(`/calendars/${encodeURIComponent(cfg.calendarId)}/events/${encodeURIComponent(externalId)}?sendUpdates=all`, { method: 'DELETE' });
      if (!res.ok && res.status !== 410) throw new BookingError(`Google event cancellation failed (${res.status})`, 'provider_error');
    },
  };
}

export function bookingAdapter(): BookingAdapter | null {
  const p = conciergeConfig().booking.provider;
  if (p === 'google') return googleAdapter();
  if (p === 'calendly') return calendlyAdapter();
  return null;
}

export function _resetGoogleTokenCache() {
  tokenCache = null;
}
