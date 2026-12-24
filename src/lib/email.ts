/**
 * Transactional email via Resend's HTTP API (no SDK dependency).
 *
 * Env:
 *   RESEND_API_KEY   — enables sending
 *   EMAIL_FROM       — verified sender, e.g. "JABADY <no-reply@your-verified-domain>"
 *   CONTACT_EMAIL_TO — inbox that receives lead notifications
 *
 * When not configured, sendEmail returns { success: false, skipped: true }.
 * It never pretends a message was sent.
 */

interface EmailPayload {
  to: string | string[];
  subject: string;
  text: string;
  replyTo?: string;
  /** Extra mail headers, e.g. List-Unsubscribe. */
  headers?: Record<string, string>;
}

export interface EmailResult {
  success: boolean;
  skipped?: boolean;
  message?: string;
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export async function sendEmail(payload: EmailPayload): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    return { success: false, skipped: true, message: 'Email provider not configured' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        headers: payload.headers,
      }),
    });
    if (!res.ok) return { success: false, message: `Email provider returned ${res.status}` };
    return { success: true };
  } catch {
    return { success: false, message: 'Network error while sending email' };
  }
}

/** Notify the team of a new lead. Returns whether delivery succeeded. */
export async function notifyNewLead(lead: {
  name: string;
  email: string;
  type: string;
  summary: string;
}): Promise<EmailResult> {
  const to = process.env.CONTACT_EMAIL_TO;
  if (!to) return { success: false, skipped: true, message: 'CONTACT_EMAIL_TO not set' };
  return sendEmail({
    to,
    subject: `New ${lead.type} inquiry: ${lead.name}`,
    text: `New ${lead.type} inquiry from the JABADY website.\n\nName: ${lead.name}\nEmail: ${lead.email}\n\n${lead.summary}\n`,
    replyTo: lead.email,
  });
}
