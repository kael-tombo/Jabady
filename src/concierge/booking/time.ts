/** Time-zone arithmetic with Intl only (no dependency). */

/** Offset of `tz` from UTC at instant `utcMs`, in milliseconds. */
export function tzOffsetMs(utcMs: number, tz: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return asUtc - Math.floor(utcMs / 1000) * 1000;
}

/** UTC instant for a wall-clock time in `tz`. */
export function zonedToUtc(y: number, m: number, d: number, hh: number, mm: number, tz: string): Date {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let utc = guess - tzOffsetMs(guess, tz);
  utc = guess - tzOffsetMs(utc, tz); // second pass handles DST transitions
  return new Date(utc);
}

/** Calendar date (y, m, d) and ISO weekday (1 = Monday) of an instant in `tz`. */
export function zonedDate(utcMs: number, tz: string) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date(utcMs));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) + 1;
  return { y: Number(get('year')), m: Number(get('month')), d: Number(get('day')), weekday };
}

export interface Slot { start: string; end: string }

/** Candidate slots in working hours for the next `horizonDays`, excluding busy intervals and the next 12 hours. */
export function candidateSlots(opts: {
  now: number; tz: string; hours: string; days: number[]; slotMinutes: number; horizonDays: number; busy: { start: number; end: number }[]; max?: number;
}): Slot[] {
  const [open, close] = opts.hours.split('-').map((t) => t.split(':').map(Number));
  const slots: Slot[] = [];
  const earliest = opts.now + 12 * 3_600_000;
  for (let i = 0; i <= opts.horizonDays && slots.length < (opts.max ?? 12); i++) {
    const { y, m, d, weekday } = zonedDate(opts.now + i * 86_400_000, opts.tz);
    if (!opts.days.includes(weekday)) continue;
    const dayStart = zonedToUtc(y, m, d, open[0], open[1] ?? 0, opts.tz).getTime();
    const dayEnd = zonedToUtc(y, m, d, close[0], close[1] ?? 0, opts.tz).getTime();
    for (let t = dayStart; t + opts.slotMinutes * 60_000 <= dayEnd; t += opts.slotMinutes * 60_000) {
      const end = t + opts.slotMinutes * 60_000;
      if (t < earliest) continue;
      if (opts.busy.some((b) => t < b.end && end > b.start)) continue;
      slots.push({ start: new Date(t).toISOString(), end: new Date(end).toISOString() });
      if (slots.length >= (opts.max ?? 12)) break;
    }
  }
  return slots;
}
