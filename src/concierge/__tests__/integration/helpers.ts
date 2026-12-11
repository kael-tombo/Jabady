import { db } from '@/lib/db';

export async function resetDb() {
  await db.$executeRawUnsafe(`TRUNCATE TABLE
    audit_logs, idempotency_keys, bookings, project_briefs, consent_records, approval_requests,
    tool_executions, agent_runs, lead_qualifications, "Lead", messages, conversations, rate_limits
    RESTART IDENTITY CASCADE`);
}

export function req(path: string, init: { method?: string; body?: unknown; token?: string; headers?: Record<string, string> } = {}) {
  return new Request(`http://localhost:3000${path}`, {
    method: init.method ?? (init.body ? 'POST' : 'GET'),
    headers: {
      'content-type': 'application/json',
      ...(init.token ? { authorization: `Bearer ${init.token}` } : {}),
      ...init.headers,
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
}

export const ctx = <P>(params: P) => ({ params: Promise.resolve(params) });

/** Reads an SSE response into a list of { event, data } objects. */
export async function readSse(res: Response) {
  const text = await res.text();
  return text
    .split('\n\n')
    .filter((b) => b.startsWith('event:'))
    .map((block) => {
      const [eventLine, dataLine] = block.split('\n');
      return { event: eventLine.slice(7), data: JSON.parse(dataLine.slice(6)) };
    });
}
