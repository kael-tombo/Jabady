/**
 * Shared wrapper for /api/v1 route handlers: request id, enablement check,
 * origin guard, error mapping. Handlers stay focused on their contract.
 */
import type { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { BodyError, corsHeaders, enabledGuard, error, originGuard, requestId } from './http';

type Ctx = { rid: string };
type Handler<P> = (request: Request, ctx: Ctx & { params: P }) => Promise<Response>;

export function route<P = Record<string, never>>(fn: Handler<P>, opts: { requireEnabled?: boolean } = {}) {
  return async (request: Request, context: { params: Promise<P> }): Promise<Response> => {
    const rid = requestId(request);
    const blocked = (opts.requireEnabled !== false ? enabledGuard(rid) : null) ?? originGuard(request, rid);
    if (blocked) return blocked;
    try {
      const params = (context?.params ? await context.params : {}) as P;
      const res = await fn(request, { rid, params });
      for (const [k, v] of Object.entries(corsHeaders(request))) res.headers.set(k, v);
      return res;
    } catch (err) {
      if (err instanceof BodyError) return error(400, 'invalid_body', err.message, rid);
      if (err instanceof ZodError) {
        return error(400, 'validation_failed', 'Request validation failed', rid, {
          fields: err.issues.slice(0, 10).map((i) => ({ path: i.path.join('.'), message: i.message })),
        });
      }
      console.error(JSON.stringify({ level: 'error', message: 'concierge route failed', requestId: rid, error: err instanceof Error ? err.message : String(err) }));
      return error(500, 'internal_error', 'Something went wrong. Please try again.', rid);
    }
  };
}

export function preflight(request: Request): NextResponse | Response {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}
