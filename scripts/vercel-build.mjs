/**
 * Vercel build (vercel.json buildCommand). Production deployments apply pending Prisma migrations before building, so
 * a release never runs against a schema it does not expect. A failed migration fails the build: the previous
 * deployment stays live.
 *
 * Previews and local builds do not migrate. Previews may share the production database (Neon through the Vercel
 * Marketplace, depending on its branch settings), and an unmerged branch must never change it.
 * `prisma migrate deploy` only applies committed migrations; it never resets or drops data on its own.
 */
import { spawnSync } from 'node:child_process';

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

const env = process.env.VERCEL_ENV;
if (env === 'production') {
  if (!process.env.DATABASE_URL_UNPOOLED) {
    console.error('vercel-build: DATABASE_URL_UNPOOLED is not set; refusing to build production without migrating.');
    process.exit(1);
  }
  console.log('vercel-build: production deployment, applying Prisma migrations');
  run('npx', ['prisma', 'migrate', 'deploy']);
} else {
  console.log(`vercel-build: ${env ?? 'local'} build, migrations skipped`);
}

// Vercel restores node_modules from its cache, so the generated client can belong to an older schema.
run('npx', ['prisma', 'generate']);
run('npm', ['run', 'build']);
