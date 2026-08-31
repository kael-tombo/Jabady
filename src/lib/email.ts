/**
 * Email helper — currently logs to console in dev, no-ops in production unless
 * RESEND_API_KEY is set. When set, will send via Resend.
 *
 * Configure in .env:
 *   RESEND_API_KEY=re_xxx
 *   CONTACT_EMAIL_TO=founders@jabady.com
 */

interface EmailPayload {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  from?: string;
}

const DEFAULT_FROM = 'Jabady Consulting <no-reply@jabady.com>';

export async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; message?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = Array.isArray(payload.to) ? payload.to : [payload.to];

  // No API key configured — log in dev, fail silently in prod (caller persists to DB)
  if (!apiKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('📧 [EMAIL — dev mode]', {
        to,
        subject: payload.subject,
        text: payload.text.slice(0, 500),
      });
    }
    return { success: true, message: 'Email logged (no API key configured)' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: payload.from || DEFAULT_FROM,
        to,
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Resend API error:', err);
      return { success: false, message: 'Email provider returned an error' };
    }

    return { success: true };
  } catch (err) {
    console.error('Email send failed:', err);
    return { success: false, message: 'Network error while sending email' };
  }
}

/** Convenience: send a notification email when a new lead is captured */
export async function notifyNewLead(payload: {
  name: string;
  email: string;
  type: string;
  message?: string;
  summary?: string;
}): Promise<void> {
  const to = process.env.CONTACT_EMAIL_TO || 'founders@jabady.com';
  const subject = `New ${payload.type} lead: ${payload.name}`;
  const text = [
    `New ${payload.type} lead received.`,
    '',
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.summary ? `\n${payload.summary}` : '',
    payload.message ? `\nMessage:\n${payload.message}` : '',
    '',
    `— Jabady Consulting website`,
  ].join('\n');

  await sendEmail({
    to,
    subject,
    text,
    replyTo: payload.email,
  });
}
