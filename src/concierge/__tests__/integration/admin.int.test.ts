import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { db } from '@/lib/db';
import { hashPassword, ADMIN_COOKIE } from '../../admin-auth';
import { createConversation, openHandoffs } from '../../repo';
import { resetDb, req, ctx } from './helpers';

// Route handlers read the session through next/headers; feed them the cookie under test.
let cookie: string | undefined;
vi.mock('next/headers', () => ({ cookies: async () => ({ get: (n: string) => (n === ADMIN_COOKIE && cookie ? { value: cookie } : undefined) }) }));

vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh() {} }) }));

const login = await import('@/app/api/v1/admin/login/route');
const leadAdmin = await import('@/app/api/v1/admin/leads/[id]/route');
const handoffAdmin = await import('@/app/api/v1/admin/handoffs/[id]/route');
const { default: HandoffsPage } = await import('@/app/admin/(panel)/handoffs/page');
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

  it('US-08: lets admins, not viewers, mark a handoff as handled, once', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    await db.conversation.update({ where: { id: conversation.id }, data: { status: 'handed_off' } });
    const call = () => handoffAdmin.POST(req(`/api/v1/admin/handoffs/${conversation.id}`, { body: {} }), ctx({ id: conversation.id }));
    cookie = (await signIn('viewer@example.com', 'viewer passphrase')).value;
    expect((await call()).status).toBe(401);
    cookie = (await signIn('admin@example.com', 'correct horse battery')).value;
    expect((await call()).status).toBe(200);
    expect(await openHandoffs()).toEqual([]);
    expect((await call()).status).toBe(404);
    expect(await db.auditLog.count({ where: { action: 'handoff.handled', target: conversation.id } })).toBe(1);
  });

  it('US-08: shows who is waiting and how to reply; only admins get the button', async () => {
    const { conversation } = await createConversation({ locale: 'fr' });
    await db.conversation.update({ where: { id: conversation.id }, data: { status: 'handed_off', summary: 'Une clinique à Tamatave' } });
    await db.toolExecution.create({ data: { conversationId: conversation.id, tool: 'request_human_handoff', executionClass: 'conditional', status: 'succeeded', input: { reason: 'Asked for a person', contactEmail: 'v@example.com' } } });
    const page = async () => renderToStaticMarkup(await HandoffsPage());
    cookie = (await signIn('viewer@example.com', 'viewer passphrase')).value;
    const viewer = await page();
    for (const s of ['mailto:v@example.com', 'Une clinique à Tamatave', `/admin/conversations/${conversation.id}`, 'French']) expect(viewer).toContain(s);
    expect(viewer).not.toContain('Mark as handled');
    cookie = (await signIn('admin@example.com', 'correct horse battery')).value;
    expect(await page()).toContain('Mark as handled');
  });

  it('rejects a forged cookie', async () => {
    cookie = 'eyJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiZXhwIjo5OTk5OTk5OTk5OTk5fQ.forged';
    expect((await sync.POST(req('/api/v1/admin/knowledge/sync', { body: {} }), ctx({}))).status).toBe(401);
  });
});
