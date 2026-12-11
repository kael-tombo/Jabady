import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { hashPassword, ADMIN_COOKIE } from '../../admin-auth';
import { resetDb, req, ctx } from './helpers';

// Route handlers read the session through next/headers; feed them the cookie under test.
let cookie: string | undefined;
vi.mock('next/headers', () => ({ cookies: async () => ({ get: (n: string) => (n === ADMIN_COOKIE && cookie ? { value: cookie } : undefined) }) }));

const login = await import('@/app/api/v1/admin/login/route');
const leadAdmin = await import('@/app/api/v1/admin/leads/[id]/route');
const sync = await import('@/app/api/v1/admin/knowledge/sync/route');

beforeAll(() => {
  process.env.CONCIERGE_ADMIN_USERS = JSON.stringify([
    { email: 'admin@example.com', role: 'admin', passwordHash: hashPassword('correct horse battery') },
    { email: 'viewer@example.com', role: 'viewer', passwordHash: hashPassword('viewer passphrase') },
  ]);
});

beforeEach(async () => {
  await resetDb();
  cookie = undefined;
});

async function signIn(email: string, password: string) {
  const res = await login.POST(req('/api/v1/admin/login', { body: { email, password }, headers: { 'x-forwarded-for': `10.0.0.${Math.floor(Math.random() * 250)}` } }), ctx({}));
  const set = res.headers.get('set-cookie') ?? '';
  return { res, value: set.match(new RegExp(`${ADMIN_COOKIE}=([^;]+)`))?.[1] };
}

describe('admin authentication and roles', () => {
  it('rejects a wrong password and audits the attempt without the password', async () => {
    const { res } = await signIn('admin@example.com', 'wrong password!');
    expect(res.status).toBe(401);
    const log = await db.auditLog.findFirstOrThrow({ where: { action: 'admin.login_failed' } });
    expect(JSON.stringify(log.metadata)).not.toContain('wrong');
  });

  it('issues an httpOnly SameSite=Strict session cookie', async () => {
    const { res, value } = await signIn('admin@example.com', 'correct horse battery');
    expect(res.status).toBe(200);
    expect(value).toBeTruthy();
    expect(res.headers.get('set-cookie')).toMatch(/HttpOnly/i);
    expect(res.headers.get('set-cookie')).toMatch(/SameSite=Strict/i);
  });

  it('lets admins change lead status but not viewers or anonymous requests', async () => {
    const lead = await db.lead.create({ data: { name: 'Ada', email: 'ada@example.com', type: 'concierge' } });
    const call = () => leadAdmin.POST(req(`/api/v1/admin/leads/${lead.id}`, { body: { status: 'contacted' } }), ctx({ id: lead.id }));

    expect((await call()).status).toBe(401);
    cookie = (await signIn('viewer@example.com', 'viewer passphrase')).value;
    expect((await call()).status).toBe(401);
    cookie = (await signIn('admin@example.com', 'correct horse battery')).value;
    expect((await call()).status).toBe(200);
    expect((await db.lead.findUniqueOrThrow({ where: { id: lead.id } })).status).toBe('contacted');
  });

  it('rejects a forged cookie', async () => {
    cookie = 'eyJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiZXhwIjo5OTk5OTk5OTk5OTk5fQ.forged';
    expect((await sync.POST(req('/api/v1/admin/knowledge/sync', { body: {} }), ctx({}))).status).toBe(401);
  });
});
