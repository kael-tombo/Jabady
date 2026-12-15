import { defineConfig } from 'vitest/config';
import path from 'path';

/**
 * Integration tests against a real Postgres + pgvector database.
 * Local: `docker compose up -d db` then `npm run test:integration`.
 * CI: a pgvector service container (see .github/workflows/ci.yml).
 */
const url = process.env.TEST_DATABASE_URL || 'postgresql://jabady:jabady@localhost:5433/jabady_test';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.int.test.ts'],
    globalSetup: ['./src/concierge/__tests__/integration/global-setup.ts'],
    fileParallelism: false,
    testTimeout: 120_000,
    hookTimeout: 120_000,
    env: {
      DATABASE_URL: url,
      DATABASE_URL_UNPOOLED: url,
      NEXT_PUBLIC_CONCIERGE_ENABLED: 'true',
      // No model by default, so the fail-closed paths are exercised. Live-model tests read the real key from
      // CONCIERGE_LIVE_ANTHROPIC_API_KEY and are skipped (reported BLOCKED) when it is absent.
      ANTHROPIC_API_KEY: '',
      CONCIERGE_LIVE_ANTHROPIC_API_KEY: process.env.CONCIERGE_LIVE_ANTHROPIC_API_KEY ?? process.env.ANTHROPIC_API_KEY ?? '',
      RESEND_API_KEY: '',
      CONCIERGE_EMBEDDINGS_PROVIDER: 'none',
      CONCIERGE_BOOKING_PROVIDER: 'calendly',
      NEXT_PUBLIC_CALENDLY_URL: 'https://calendly.com/jabady-test/30min',
      CONCIERGE_ADMIN_SESSION_SECRET: 'integration-test-secret-integration-test-secret',
      CRON_SECRET: 'cron-test-secret',
      // CENTRAL-BRAIN tests (central-brain.int.test.ts) run only against a real platform named here.
      CONCIERGE_BRAIN: 'anthropic',
      CENTRAL_BRAIN_TEST_URL: process.env.CENTRAL_BRAIN_TEST_URL ?? '',
      CENTRAL_BRAIN_TEST_API_KEY: process.env.CENTRAL_BRAIN_TEST_API_KEY ?? '',
      CENTRAL_BRAIN_TEST_SIGNING_SECRET: process.env.CENTRAL_BRAIN_TEST_SIGNING_SECRET ?? '',
      CENTRAL_BRAIN_TEST_ROUTE: process.env.CENTRAL_BRAIN_TEST_ROUTE ?? '',
    },
  },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
