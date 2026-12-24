import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimitShared, getClientIP } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/email';
import { absoluteUrl } from '@/config/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface NewsletterPayload {
  email?: string;
  name?: string;
  source?: string;
  // Honeypot
  website?: string;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    const rl = await rateLimitShared({ key: `newsletter:${ip}`, limit: 3, windowMs: 10 * 60 * 1000 });
    if (!rl.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as NewsletterPayload;

    // Honeypot
    if (body.website) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const email = (body.email || '').trim().toLowerCase();
    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // Upsert: if already subscribed, idempotent success
    const existing = await db.newsletterSubscriber.findUnique({ where: { email } });
    if (existing) {
      if (existing.status === 'unsubscribed') {
        await db.newsletterSubscriber.update({
          where: { email },
          data: { status: 'active' },
        });
        return NextResponse.json({ success: true, message: 'Welcome back!' });
      }
      return NextResponse.json({ success: true, message: 'You are already subscribed.' });
    }

    // Create new subscriber with unsubscribe token
    const token = crypto.randomUUID().replace(/-/g, '');
    await db.newsletterSubscriber.create({
      data: {
        email,
        name: body.name?.trim() || null,
        source: body.source || 'website',
        token,
      },
    });

    // Welcome email — the visitor is told about it only if it was actually sent.
    const unsubscribeUrl = absoluteUrl(`/api/newsletter/unsubscribe?token=${token}`);
    const welcome = await sendEmail({
      to: email,
      subject: 'Welcome to JABADY Insights',
      text: [
        `Hi${body.name ? ` ${body.name.trim()}` : ''},`,
        '',
        'Thank you for subscribing to JABADY Insights: engineering notes on enterprise AI,',
        'data and industrial intelligence. We write when we have something useful to share.',
        '',
        'Unsubscribe at any time:',
        unsubscribeUrl,
        '',
        'JABADY',
      ].join('\n'),
      // Lets mail apps show their own unsubscribe button (RFC 8058).
      headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    });

    return NextResponse.json(
      {
        success: true,
        message: welcome.success
          ? 'You are subscribed. A confirmation email is on its way.'
          : 'You are subscribed.',
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Newsletter API error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
