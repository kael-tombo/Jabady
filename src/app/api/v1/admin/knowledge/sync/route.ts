import { route } from '@/concierge/route';
import { error, json } from '@/concierge/http';
import { requireAdmin } from '@/concierge/admin-auth';
import { syncKnowledge } from '@/concierge/knowledge/store';
import { audit } from '@/concierge/repo';

export const runtime = 'nodejs';
export const maxDuration = 300;

/** POST /api/v1/admin/knowledge/sync — re-indexes the verified corpus (and embeddings) into Postgres. Admin role. */
export const POST = route(async (_request, { rid }) => {
  const admin = await requireAdmin('admin');
  if (!admin) return error(401, 'unauthorized', 'Admin role required', rid);
  const result = await syncKnowledge();
  await audit(`admin:${admin.email}`, 'knowledge.sync', undefined, JSON.parse(JSON.stringify(result)));
  return json(result, rid);
}, { requireEnabled: false });
