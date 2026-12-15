import { z } from 'zod';
import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { error, json, readJson } from '@/concierge/http';
import { requireAdmin } from '@/concierge/admin-auth';
import { audit } from '@/concierge/repo';

export const runtime = 'nodejs';

const body = z.object({
  status: z.enum(['new', 'discovering', 'qualified', 'review_required', 'contacted', 'converted', 'closed']).optional(),
  followUpStatus: z.enum(['not_started', 'pending', 'done']).optional(),
}).strict();

/** POST /api/v1/admin/leads/:id — move a lead through the pipeline. Admin role. */
export const POST = route<{ id: string }>(async (request, { rid, params }) => {
  const admin = await requireAdmin('admin');
  if (!admin) return error(401, 'unauthorized', 'Admin role required', rid);
  const input = body.parse(await readJson(request));
  const lead = await db.lead.update({ where: { id: params.id }, data: input }).catch(() => null);
  if (!lead) return error(404, 'not_found', 'Lead not found', rid);
  await audit(`admin:${admin.email}`, 'lead.status_changed', lead.id, input);
  return json({ id: lead.id, status: lead.status, followUpStatus: lead.followUpStatus }, rid);
}, { requireEnabled: false });
