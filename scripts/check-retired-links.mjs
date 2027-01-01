// Retired location guard. Born in the January 2027 samwise gardening
// pass: when the Website Checker moved onto the main Phoenix site, this
// repo's footer still linked to its retired subdomain until a follow-up
// fix (58c9eaf), and the business repo needed the same sweep across
// four files in the same move (597a46d there, after the move itself in
// f0cce2d there).
//
// Checks, with no dependencies:
// 1. No source file in frontend/src, frontend/public, or backend still
//    references a retired location.
// Run with: node scripts/check-retired-links.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const retiredLocations = ['audit.phoenixwebsites.ai'];

let failures = 0;
function scanDir(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(full);
    } else if (/\.(ts|html|js|mjs|json|txt)$/.test(entry.name)) {
      const text = readFileSync(full, 'utf8');
      for (const retired of retiredLocations) {
        if (text.includes(retired)) {
          console.log(`FAIL  ${full.slice(root.length + 1)} still references retired location ${retired}`);
          failures++;
        }
      }
    }
  }
}
for (const dir of ['frontend/src', 'frontend/public', 'backend']) {
  scanDir(join(root, dir));
}

if (failures === 0) {
  console.log('PASS  no source references a retired location');
} else {
  console.log(`FAIL  ${failures} retired location problem(s) found`);
  process.exit(1);
}
