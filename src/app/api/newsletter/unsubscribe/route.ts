import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const page = (request: NextRequest, query: Record<string, string>) =>
  // 303 so the browser follows the answer to a form with a GET.
  NextResponse.redirect(new URL(`/newsletter?${new URLSearchParams(query)}`, request.url), 303);

/**
 * The link in the email. Mail scanners and link previews open links too, so
 * this changes nothing: it opens a page with a button that sends the POST below.
 */
export function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');
  return token ? page(request, { status: 'confirm', token }) : page(request, { status: 'invalid' });
}

/**
 * Unsubscribes. Called by the button on the confirmation page, which gets a
 * page back, and by mail apps' own "Unsubscribe" button (RFC 8058), which
 * sends List-Unsubscribe=One-Click and must get a plain status, not a redirect.
 */
export async function POST(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token');
  const form = await request.formData().catch(() => null);
  const oneClick = form?.get('List-Unsubscribe') === 'One-Click';
  const answer = (status: string, code: number) =>
    oneClick ? new NextResponse(null, { status: code }) : page(request, { status });

  try {
    const subscriber = token ? await db.newsletterSubscriber.findUnique({ where: { token } }) : null;
    if (!token || !subscriber) return answer('invalid', 404);
    if (subscriber.status === 'unsubscribed') return answer('already', 200);
    await db.newsletterSubscriber.update({ where: { token }, data: { status: 'unsubscribed' } });
    return answer('unsubscribed', 200);
  } catch (err) {
    console.error('Newsletter unsubscribe error:', err);
    return answer('error', 500);
  }
}
