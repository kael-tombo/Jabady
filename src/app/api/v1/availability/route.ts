import { route, preflight } from '@/concierge/route';
import { error, json, limit } from '@/concierge/http';
import { bookingAdapter, BookingError } from '@/concierge/booking';

export const runtime = 'nodejs';

/** GET /api/v1/availability — open consultation slots (Google Calendar / Calendly API) or a scheduling link. */
export const GET = route(async (request, { rid }) => {
  const limited = await limit(request, 'availability', 20, 60_000, rid);
  if (limited) return limited;
  const adapter = bookingAdapter();
  if (!adapter) return error(503, 'booking_not_configured', 'Online scheduling is not configured.', rid);
  try {
    const availability = await adapter.availability();
    if (availability.mode === 'unavailable') return error(503, 'booking_unavailable', availability.reason, rid);
    return json(availability, rid);
  } catch (err) {
    return error(502, 'booking_provider_error', err instanceof BookingError ? err.message : 'Scheduling provider failed', rid);
  }
});

export const OPTIONS = preflight;
