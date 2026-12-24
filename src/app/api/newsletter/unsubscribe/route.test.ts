import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const { findUnique, update } = vi.hoisted(() => ({ findUnique: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/db', () => ({ db: { newsletterSubscriber: { findUnique, update } } }));

import { GET, POST } from './route';

const url = (token?: string) => `http://localhost/api/newsletter/unsubscribe${token ? `?token=${token}` : ''}`;
const post = (token?: string, body: Record<string, string> = {}) =>
  POST(new NextRequest(url(token), { method: 'POST', body: new URLSearchParams(body) }));
const goesTo = (res: Response) => new URL(res.headers.get('location')!).search;
const oneClick = { 'List-Unsubscribe': 'One-Click' };

beforeEach(() => {
  findUnique.mockReset().mockResolvedValue({ id: '1', status: 'active' });
  update.mockReset().mockResolvedValue({});
});

describe('newsletter unsubscribe', () => {
  it('changes nothing when the link is only opened, as mail scanners do', () => {
    expect(goesTo(GET(new NextRequest(url('abc'))))).toBe('?status=confirm&token=abc');
    expect(goesTo(GET(new NextRequest(url())))).toBe('?status=invalid');
    expect(update).not.toHaveBeenCalled();
  });

  it('unsubscribes from the confirmation button, then shows a page', async () => {
    const res = await post('abc');
    expect(res.status).toBe(303);
    expect(goesTo(res)).toBe('?status=unsubscribed');
    expect(update).toHaveBeenCalledWith({ where: { token: 'abc' }, data: { status: 'unsubscribed' } });
  });

  it('answers a mail app without a redirect', async () => {
    const res = await post('abc', oneClick);
    expect(res.status).toBe(200);
    expect(res.headers.get('location')).toBeNull();
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('reports unknown links, repeats and failures', async () => {
    findUnique.mockResolvedValueOnce({ id: '1', status: 'unsubscribed' });
    expect(goesTo(await post('abc'))).toBe('?status=already');
    findUnique.mockResolvedValue(null);
    expect(goesTo(await post('nope'))).toBe('?status=invalid');
    expect((await post('nope', oneClick)).status).toBe(404);
    expect(goesTo(await post())).toBe('?status=invalid');
    expect(update).not.toHaveBeenCalled();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    findUnique.mockRejectedValue(new Error('down'));
    expect(goesTo(await post('abc'))).toBe('?status=error');
    expect((await post('abc', oneClick)).status).toBe(500);
  });
});
