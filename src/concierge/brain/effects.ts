/**
 * Tool calls from CENTRAL-BRAIN, recorded once per idempotency key (the platform reuses the key when it retries a
 * call, so a lead or approval is never created twice). The same rows carry what the call produced for the visitor
 * (a card, the passages it read) back to the turn that is streaming, scoped by Jabady's agent run id.
 */
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import type { ToolEffect } from '../llm/types';

export interface StoredToolResult extends ToolEffect {
  modelContent: string;
  isError: boolean;
}

const keyOf = (idempotencyKey: string) => `brain-tool:${idempotencyKey}`;
const scopeOf = (runId: string) => `brain-run:${runId}`;

export async function findToolResult(idempotencyKey: string): Promise<StoredToolResult | null> {
  const row = await db.idempotencyKey.findUnique({ where: { key: keyOf(idempotencyKey) } });
  return row ? (row.response as unknown as StoredToolResult) : null;
}

/** Returns the stored result: the earlier one when another delivery of the same call won the race. */
export async function storeToolResult(idempotencyKey: string, runId: string, result: StoredToolResult): Promise<StoredToolResult> {
  try {
    await db.idempotencyKey.create({ data: { key: keyOf(idempotencyKey), scope: scopeOf(runId), response: result as unknown as Prisma.InputJsonValue } });
    return result;
  } catch {
    return (await findToolResult(idempotencyKey)) ?? result;
  }
}

/** The effects recorded for one turn, oldest first, skipping the ones already seen. */
export async function readEffects(runId: string, seen: Set<string>): Promise<ToolEffect[]> {
  const rows = await db.idempotencyKey.findMany({ where: { scope: scopeOf(runId) }, orderBy: { createdAt: 'asc' } });
  const out: ToolEffect[] = [];
  for (const r of rows) {
    if (seen.has(r.key)) continue;
    seen.add(r.key);
    const { tool, status, card, sources } = r.response as unknown as StoredToolResult;
    out.push({ tool, status, card, sources });
  }
  return out;
}
