-- An unknown cost is NULL, never 0 (zero-fake policy, ADR-0001).
ALTER TABLE "agent_runs" ALTER COLUMN "cost_usd" DROP NOT NULL;
ALTER TABLE "agent_runs" ALTER COLUMN "cost_usd" DROP DEFAULT;
