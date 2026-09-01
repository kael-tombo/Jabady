import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit, getClientIP } from '@/lib/rate-limit';
import { notifyNewLead } from '@/lib/email';
import { verifyTurnstile } from '@/lib/turnstile';
import { createRequestLogger } from '@/lib/logger';

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  message?: string;
  // Consultation-wizard fields (passed through `message` today, but
  // we forward them as structured fields for richer CRM data).
  service_interest?: string;
  budget_range?: string;
  timeline?: string;
  industry?: string;
  teamSize?: string;
  automationLevel?: number;
  desiredOutcomes?: string[];
  preferredDate?: string;
  preferredTime?: string;
  source?: string;
  // Cloudflare Turnstile token — required only if a site key is configured.
  turnstileToken?: string;
  // Honeypot — should remain empty
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LEN = 10_000;

export async function POST(request: NextRequest) {
  const log = createRequestLogger(request);
  try {
    // ── Rate limit: 5 submissions per IP per 10 minutes ──
    const ip = getClientIP(request);
    const rl = rateLimit({ key: `contact:${ip}`, limit: 5, windowMs: 10 * 60 * 1000 });
    if (!rl.allowed) {
      const retryAfterSec = Math.ceil((rl.resetAt - Date.now()) / 1000);
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // ── Honeypot field — silently succeed if filled (bot trap) ──
    // Keep this check BEFORE Turnstile validation so genuine bots (which
    // fill every field) never reach the heavier Turnstile verification path.
    if (body.website) {
      // Pretend success so bots do not retry
      return NextResponse.json({ success: true, message: 'Thank you!' }, { status: 200 });
    }

    // ── Cloudflare Turnstile verification ──
    // If the public site key is configured (server checks via the matching
    // secret key) we require a valid token. If Turnstile is not configured
    // at all, verification is skipped and the form remains usable.
    if (process.env.TURNSTILE_SECRET_KEY) {
      if (!body.turnstileToken) {
        return NextResponse.json(
          { error: 'Bot verification token is missing. Please refresh the page and try again.' },
          { status: 400 }
        );
      }
      const ok = await verifyTurnstile(body.turnstileToken);
      if (!ok) {
        return NextResponse.json(
          { error: 'Bot verification failed. Please refresh the page and try again.' },
          { status: 400 }
        );
      }
    }

    const {
      name, email, company, phone, message,
      service_interest, budget_range, timeline, industry,
      teamSize, automationLevel, desiredOutcomes,
      preferredDate, preferredTime, source,
    } = body;

    // ── Validation ──
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (name.length > 200 || email.length > 200) {
      return NextResponse.json(
        { error: 'Field length exceeds maximum.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length > MAX_MESSAGE_LEN) {
      return NextResponse.json(
        { error: `Message exceeds maximum length of ${MAX_MESSAGE_LEN} characters.` },
        { status: 400 }
      );
    }

    // ── Persist to DB ──
    const leadType = preferredDate ? 'consultation' : 'contact';
    const lead = await db.lead.create({
      data: {
        type: leadType,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        company: company?.trim() || null,
        phone: phone?.trim() || null,
        message: message.trim(),
        industry: industry || null,
        teamSize: teamSize || null,
        budget: budget_range || null,
        timeline: timeline || null,
        automationLevel: automationLevel ?? null,
        desiredOutcomes: desiredOutcomes && desiredOutcomes.length > 0
          ? JSON.stringify(desiredOutcomes)
          : null,
        preferredDate: preferredDate || null,
        preferredTime: preferredTime || null,
        source: source || 'contact-form',
      },
    });

    // ── Notify team (non-blocking — fail silently if email provider is down) ──
    void notifyNewLead({
      name,
      email,
      type: leadType,
      message,
      summary: [
        company ? `Company: ${company}` : null,
        phone ? `Phone: ${phone}` : null,
        industry ? `Industry: ${industry}` : null,
        budget_range ? `Budget: ${budget_range}` : null,
        timeline ? `Timeline: ${timeline}` : null,
        preferredDate ? `Preferred Date: ${preferredDate}` : null,
        preferredTime ? `Preferred Time: ${preferredTime}` : null,
      ].filter(Boolean).join('\n'),
    }).catch((err) => log.error('notifyNewLead failed', { error: err.message }));

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! We'll be in touch within 24 hours.",
      },
      { status: 200 }
    );
  } catch (err) {
    log.error('Contact API error', { error: err instanceof Error ? err.message : String(err) });
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
