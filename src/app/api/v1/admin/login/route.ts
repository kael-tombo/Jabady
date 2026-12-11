import { NextResponse } from 'next/server';
import { z } from 'zod';
import { route } from '@/concierge/route';
import { error, limit, readJson } from '@/concierge/http';
import { authenticate, createSessionValue, sessionCookie } from '@/concierge/admin-auth';
import { audit } from '@/concierge/repo';

export const runtime = 'nodejs';

const body = z.object({ email: z.string().max(200), password: z.string().min(1).max(200) }).strict();

/** POST /api/v1/admin/login — sets the signed admin session cookie. */
export const POST = route(async (request, { rid }) => {
  const limited = await limit(request, 'admin-login', 5, 15 * 60_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const session = authenticate(input.email, input.password);
  if (!session) {
    await audit('system', 'admin.login_failed', undefined, { email: input.email.slice(0, 3) });
    return error(401, 'invalid_credentials', 'Invalid email or password', rid);
  }
  await audit(`admin:${session.email}`, 'admin.login');
  const res = NextResponse.json({ ok: true, role: session.role }, { headers: { 'X-Request-Id': rid } });
  res.cookies.set(sessionCookie(createSessionValue(session.email, session.role)));
  return res;
}, { requireEnabled: false });
