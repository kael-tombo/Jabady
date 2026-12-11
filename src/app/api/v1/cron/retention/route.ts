import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { error, json } from '@/concierge/http';
import { safeEqual } from '@/concierge/security';
import { purgeExpired } from '@/concierge/repo';

export const runtime = 'nodejs';

/**
 * GET /api/v1/cron/retention — daily retention job (Vercel Cron sends
 * "Authorization: Bearer $CRON_SECRET"; scheduled daily in vercel.json). Deletes expired conversations,
 * expires stale approvals, prunes old idempotency keys and expired rate-limit windows.
 */
export const GET = route(async (request, { rid }) => {
  const secret = process.env.CRON_SECRET;
  const given = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
  if (!secret || !safeEqual(given, secret)) return error(401, 'unauthorized', 'Unauthorized', rid);
  const conversations = await purgeExpired();
  const approvals = await db.approvalRequest.updateMany({ where: { status: 'pending', expiresAt: { lt: new Date() } }, data: { status: 'expired' } });
  const keys = await db.idempotencyKey.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 7 * 86_400_000) } } });
  const rateLimits = await db.$executeRaw`DELETE FROM rate_limits WHERE reset_at < now()`;
  return json({ conversations, approvalsExpired: approvals.count, idempotencyKeysPruned: keys.count, rateLimitWindowsPruned: rateLimits }, rid);
}, { requireEnabled: false });
