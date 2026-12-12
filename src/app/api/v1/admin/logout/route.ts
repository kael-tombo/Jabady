import { NextResponse } from 'next/server';
import { route } from '@/concierge/route';
import { ADMIN_COOKIE } from '@/concierge/admin-auth';

export const runtime = 'nodejs';

/** POST /api/v1/admin/logout */
export const POST = route(async (_request, { rid }) => {
  const res = NextResponse.json({ ok: true }, { headers: { 'X-Request-Id': rid } });
  res.cookies.set({ name: ADMIN_COOKIE, value: '', path: '/', maxAge: 0 });
  return res;
}, { requireEnabled: false });
