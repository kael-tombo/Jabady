import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const token = request.nextUrl.searchParams.get('token');
    if (!token) {
      return NextResponse.redirect(new URL('/newsletter?status=invalid', request.url));
    }

    const subscriber = await db.newsletterSubscriber.findUnique({ where: { token } });
    if (!subscriber) {
      return NextResponse.redirect(new URL('/newsletter?status=invalid', request.url));
    }

    if (subscriber.status === 'unsubscribed') {
      return NextResponse.redirect(new URL('/newsletter?status=already', request.url));
    }

    await db.newsletterSubscriber.update({
      where: { token },
      data: { status: 'unsubscribed' },
    });

    return NextResponse.redirect(new URL('/newsletter?status=unsubscribed', request.url));
  } catch (err) {
    console.error('Newsletter unsubscribe error:', err);
    return NextResponse.redirect(new URL('/newsletter?status=error', request.url));
  }
}
