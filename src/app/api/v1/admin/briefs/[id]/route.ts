import { z } from 'zod';
import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { error, json, readJson } from '@/concierge/http';
import { requireAdmin } from '@/concierge/admin-auth';
import { audit } from '@/concierge/repo';

export const runtime = 'nodejs';

const body = z.object({ status: z.enum(['saved', 'reviewed']) }).strict();

/** POST /api/v1/admin/briefs/:id — mark a project brief reviewed. Admin role. */
export const POST = route<{ id: string }>(async (request, { rid, params }) => {
  const admin = await requireAdmin('admin');
  if (!admin) return error(401, 'unauthorized', 'Admin role required', rid);
  const input = body.parse(await readJson(request));
  const brief = await db.projectBrief.update({ where: { id: params.id }, data: input }).catch(() => null);
  if (!brief) return error(404, 'not_found', 'Brief not found', rid);
  await audit(`admin:${admin.email}`, 'brief.reviewed', brief.id, input);
  return json({ id: brief.id, status: brief.status }, rid);
}, { requireEnabled: false });
