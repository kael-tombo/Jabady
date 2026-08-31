import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { rateLimit, getClientIP } from '@/lib/rate-limit';
import { sendEmail } from '@/lib/email';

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
    const rl = rateLimit({ key: `newsletter:${ip}`, limit: 3, windowMs: 10 * 60 * 1000 });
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

    // Send welcome email (non-blocking)
    void sendEmail({
      to: email,
      subject: 'Welcome to the Jabady Consulting newsletter',
      text: [
        `Hi${body.name ? ` ${body.name}` : ''},`,
        '',
        'Thanks for subscribing to the Jabady Consulting newsletter.',
        'You will receive our latest insights on AI, automation, and digital transformation — usually one email per week.',
        '',
        'If you ever want to unsubscribe, just click here:',
        `https://jabady.com/api/newsletter/unsubscribe?token=${token}`,
        '',
        '— The Jabady team',
      ].join('\n'),
    }).catch((err) => console.error('Welcome email failed:', err));

    return NextResponse.json(
      { success: true, message: 'You are subscribed! Check your inbox for a welcome email.' },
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
