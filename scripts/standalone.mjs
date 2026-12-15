import { cpSync } from 'node:fs';

for (const name of ['.next/static', 'public']) {
  cpSync(name, '.next/standalone/' + name, {recursive:true});
}
