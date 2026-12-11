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
    testTimeout: 30_000,
    hookTimeout: 120_000,
    env: {
      DATABASE_URL: url,
      DATABASE_URL_UNPOOLED: url,
      NEXT_PUBLIC_CONCIERGE_ENABLED: 'true',
      CONCIERGE_LLM_PROVIDER: 'mock',
      ANTHROPIC_API_KEY: '',
      OPENCODE_API_KEY: '',
      RESEND_API_KEY: '',
      CONCIERGE_EMBEDDINGS_PROVIDER: 'none',
      CONCIERGE_BOOKING_PROVIDER: 'calendly',
      NEXT_PUBLIC_CALENDLY_URL: 'https://calendly.com/jabady-test/30min',
      CONCIERGE_ADMIN_SESSION_SECRET: 'integration-test-secret-integration-test-secret',
      CRON_SECRET: 'cron-test-secret',
    },
  },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
