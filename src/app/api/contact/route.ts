import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimitShared, getClientIP } from '@/lib/rate-limit';
import { notifyNewLead } from '@/lib/email';
import { verifyTurnstile } from '@/lib/turnstile';
import { createRequestLogger } from '@/lib/logger';
import { partnershipProjectTypes, validateContact } from '@/lib/contact-schema';

/**
 * Project inquiry endpoint.
 *
 * A submission is reported as successful only if it was durably captured:
 * stored in the database and/or delivered to the team inbox. If neither
 * channel works, the visitor gets an error, so no lead disappears silently.
 */
export async function POST(request: NextRequest) {
  const log = createRequestLogger(request);

  const ip = getClientIP(request);
  const rl = await rateLimitShared({ key: `contact:${ip}`, limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rl.allowed) {
    const retryAfter = Math.ceil((rl.resetAt - Date.now()) / 1000);
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend success so they do not retry.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  if (process.env.TURNSTILE_SECRET_KEY) {
    const token = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
    if (!token || !(await verifyTurnstile(token))) {
      return NextResponse.json(
        { error: 'Bot verification failed. Please refresh the page and try again.' },
        { status: 400 },
      );
    }
  }

  const result = validateContact(body);
  if (!result.ok) {
    return NextResponse.json({ error: 'Please correct the highlighted fields.', fields: result.errors }, { status: 400 });
  }
  const d = result.data;
  const message = `Project type: ${d.projectType}\n\n${d.challenge}`;

  let stored = false;
  try {
    await db.lead.create({
      data: {
        type: (partnershipProjectTypes as readonly string[]).includes(d.projectType) ? 'partnership' : 'project',
        name: d.name,
        email: d.email,
        company: d.company,
        message,
        budget: d.budget ?? null,
        timeline: d.timeline,
        source: typeof body.source === 'string' ? body.source.slice(0, 80) : 'contact-page',
      },
    });
    stored = true;
  } catch (err) {
    log.error('Lead persistence failed', { error: err instanceof Error ? err.message : String(err) });
  }

  const mail = await notifyNewLead({
    name: d.name,
    email: d.email,
    type: d.projectType,
    summary: [`Company: ${d.company}`, `Timeline: ${d.timeline}`, d.budget ? `Budget: ${d.budget}` : null, '', d.challenge]
      .filter((l) => l !== null)
      .join('\n'),
  });
  if (!mail.success && !mail.skipped) log.error('Lead notification failed', { error: mail.message });

  if (!stored && !mail.success) {
    log.error('Inquiry could not be captured by any channel');
    return NextResponse.json(
      { error: 'We could not record your message right now. Please try again in a few minutes.' },
      { status: 503 },
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
