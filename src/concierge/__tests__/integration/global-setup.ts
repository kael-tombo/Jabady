import { execSync } from 'node:child_process';

/**
 * Applies pending Prisma migrations to the test database (non-destructive).
 * Each test file truncates the concierge tables itself (helpers.resetDb).
 */
export default function setup() {
  const url = process.env.TEST_DATABASE_URL || 'postgresql://jabady:jabady@localhost:5433/jabady_test';
  if (!/jabady_test|_test\b|localhost|127\.0\.0\.1/.test(url)) throw new Error('Refusing to run integration tests against a non-test database');
  execSync('npx prisma migrate deploy', { stdio: 'inherit', env: { ...process.env, DATABASE_URL: url, DATABASE_URL_UNPOOLED: url } });
}
