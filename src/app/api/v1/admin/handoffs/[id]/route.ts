import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { error, json } from '@/concierge/http';
import { requireAdmin } from '@/concierge/admin-auth';
import { audit } from '@/concierge/repo';

export const runtime = 'nodejs';

/** POST /api/v1/admin/handoffs/:conversationId — marks a visitor's request for a person as handled. Admin role. */
export const POST = route<{ id: string }>(async (_request, { rid, params }) => {
  const admin = await requireAdmin('admin');
  if (!admin) return error(401, 'unauthorized', 'Admin role required', rid);
  const { count } = await db.conversation.updateMany({ where: { id: params.id, status: 'handed_off' }, data: { status: 'closed' } });
  if (!count) return error(404, 'not_found', 'No open handoff for this conversation', rid);
  await audit(`admin:${admin.email}`, 'handoff.handled', params.id);
  return json({ id: params.id, status: 'closed' }, rid);
}, { requireEnabled: false });
