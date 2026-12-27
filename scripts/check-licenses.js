// Fails when a locked dependency declares a license that is not on the allowlist. It reads only package-lock.json, so it runs offline.
import fs from 'node:fs/promises';

const ALLOWED = new Set(['0BSD', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause', 'ISC', 'MIT', 'MIT OR Apache-2.0']);

const lock = JSON.parse(await fs.readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
const packages = Object.entries(lock.packages ?? {}).filter(([location]) => location !== '');
const refused = packages.filter(([, info]) => !ALLOWED.has(info.license));

for (const [location, info] of refused) {
  console.error(`${location}@${info.version}: license ${info.license ?? 'not declared'} is not allowed`);
}

if (packages.length === 0) {
  console.error('package-lock.json lists no dependencies, so nothing was checked');
  process.exit(1);
}

if (refused.length > 0) process.exit(1);

console.log(`licenses of ${packages.length} locked packages are allowed`);
