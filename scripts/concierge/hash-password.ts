/**
 * Hash an admin password for CONCIERGE_ADMIN_USERS.
 *   npm run concierge:hash-password -- "a long passphrase"
 */
import { hashPassword } from '@/concierge/admin-auth';

const password = process.argv[2];
if (!password || password.length < 12) {
  console.error('Usage: npm run concierge:hash-password -- "<password of at least 12 characters>"');
  process.exit(1);
}
console.log(hashPassword(password));
